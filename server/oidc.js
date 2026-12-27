// Optional sign-in through an OpenID Connect provider: authorization code flow with
// PKCE as a public client, so there is no client secret to store.

const crypto = require('crypto');

const random = () => crypto.randomBytes(32).toString('base64url');

// The ID token comes straight from the provider over TLS, which OpenID Connect Core
// 3.1.3.7 accepts in place of checking its signature. So plain HTTP is for tests only.
function requireTls(url) {
    const { protocol, hostname } = new URL(url);
    if (protocol !== 'https:' && hostname !== '127.0.0.1') throw new Error(`${url} must use https`);
    return url;
}

module.exports = function createOidc({ OIDC_ISSUER: issuer, OIDC_CLIENT_ID: clientId, OIDC_REDIRECT_URI: redirectUri, OIDC_NAME: name }) {
    if (!issuer && !clientId && !redirectUri) return null;
    if (!issuer || !clientId || !redirectUri) throw new Error('Set OIDC_ISSUER, OIDC_CLIENT_ID and OIDC_REDIRECT_URI together.');
    requireTls(issuer);

    async function getJson(url, options) {
        const res = await fetch(requireTls(url), { redirect: 'error', signal: AbortSignal.timeout(10000), ...options });
        if (!res.ok) throw new Error(`${url} answered ${res.status}`);
        return res.json();
    }

    async function discover() {
        const config = await getJson(issuer.replace(/\/$/, '') + '/.well-known/openid-configuration');
        if (config.issuer !== issuer) throw new Error(`The provider calls itself ${config.issuer}, not ${issuer}`);
        return config;
    }

    // Returns where to send the browser, and the pending sign-in to keep in its cookie
    async function start() {
        const { authorization_endpoint } = await discover();
        const [state, nonce, verifier] = [random(), random(), random()];
        const url = new URL(authorization_endpoint);
        for (const [key, value] of Object.entries({
            response_type: 'code', client_id: clientId, redirect_uri: redirectUri, scope: 'openid profile', state, nonce,
            code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256'
        })) url.searchParams.set(key, value);
        return { url: url.href, pending: [state, nonce, verifier].join('.') };
    }

    // Returns who signed in, or throws
    async function finish(query, pending) {
        const [state, nonce, verifier] = (pending || '').split('.');
        if (!verifier || query.get('state') !== state) throw new Error('This sign-in was not started in this browser, or took too long');
        if (query.get('iss') && query.get('iss') !== issuer) throw new Error('The answer came from another provider');
        if (!query.get('code')) throw new Error(`The provider refused: ${JSON.stringify(query.get('error'))}`);
        const { token_endpoint, userinfo_endpoint } = await discover();
        const { id_token, access_token } = await getJson(token_endpoint, {
            method: 'POST',
            body: new URLSearchParams({ grant_type: 'authorization_code', code: query.get('code'), client_id: clientId, redirect_uri: redirectUri, code_verifier: verifier })
        });
        const claims = JSON.parse(Buffer.from(id_token.split('.')[1], 'base64url').toString('utf8'));
        const audience = [].concat(claims.aud);
        if (claims.iss !== issuer || audience.length !== 1 || audience[0] !== clientId) throw new Error('The ID token is for another site');
        if (claims.nonce !== nonce || !(claims.exp * 1000 > Date.now())) throw new Error('The ID token is old or from another sign-in');
        if (typeof claims.sub !== 'string' || !claims.sub) throw new Error('The ID token names nobody');
        let username = claims.preferred_username;
        if (!username && userinfo_endpoint) { // providers may keep profile details out of the ID token
            const info = await getJson(userinfo_endpoint, { headers: { Authorization: 'Bearer ' + access_token } });
            if (info.sub !== claims.sub) throw new Error('The user info is for someone else');
            username = info.preferred_username;
        }
        return { identity: `${issuer} ${claims.sub}`, name: username };
    }

    return { name: name || 'single sign-on', start, finish };
};
