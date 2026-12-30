# AI Security Study Hub

A free, unofficial study guide for the ISC2 AI Security pilot exam that you host yourself, with accounts and progress that follows you between your phone and computer.

Built on the original study guide by [dinoselimovic](https://github.com/dinoselimovic). See [Credits](#credits).

## What's in the guide

- A textbook chapter for each of the six domains, with 18 diagrams and 18 interactive figures, plus a frameworks reference
- 258 quiz questions with an explanation after every answer, and a mixed quiz weighted by exam domain
- Two full-length practice exams (160 questions, 3 hours), a half-length exam and a quick exam
- Flashcards with spaced repetition, and a review list of the questions you missed
- A study schedule built from your own exam date

### Try the interactive figures

Each domain has three **Try it** figures within its lessons. Choose a case or move a slider to update the diagram and explanation. Using a keyboard, Tab to a button and press Enter or Space, or use the arrow keys on a slider. Figures work offline once the site is saved. They reset on reload and do not affect quiz scores or saved progress.

| Domain | Figures and sections |
|---|---|
| 1. Fundamentals | Neural networks (1.1), prompting and tuning (1.2), drift (1.3) |
| 2. Governance | AI RMF (2.1), fairness metrics (2.2), risk limit (2.3) |
| 3. Data and models | Deletion and lineage (3.1), privacy budget (3.2), model approval (3.6) |
| 4. Architecture | Retrieval permissions (4.1), GPU sharing (4.2), deprovisioning (4.7) |
| 5. Operations | Reject rates (5.1), tool logs (5.2), containment and evidence (5.5) |
| 6. Testing | Rollback (6.2), AI bill of materials (6.3), regression tests (6.6) |

## What this version adds

- **Accounts.** Sign in on your phone or computer and carry on from the same place. Reading place, flag, highlights, quizzes, exams, flashcards and exam date all belong to the account. You can also sign in through your own OpenID Connect provider.
- **Reading flag.** Press "Flag my place" (or F) to mark the paragraph at the top of the screen, or tap any paragraph to flag that one. There is one flag, and it stays put until you move it. The dashboard has a "Go to flag" button.
- **Highlights.** Tap a paragraph and choose Highlight. Tap a heading to highlight the whole section. They are listed at the top of the textbook contents.
- **Automatic place.** Each chapter also reopens at the paragraph you were last on, flagged or not.
- **More study content.** Textbook diagrams, extra quiz questions, broader topic coverage in the practice exams, and further corrections.
- **Offline use.** Once saved on a device over HTTPS, the site opens without a connection and syncs when the server is back.
- **A small server** with no dependencies beyond Node, packaged for Docker.

## Run it

### With a container management app

1. Download this repository as a ZIP, extract it, and copy the folder to your server.
2. In the app, create a Compose project from that folder, using the existing `compose.yaml`.
3. If port 8080 is taken, change `8080` in `${PORT:-8080}` to a free port.
4. Start the project. It builds the image and starts the container.

### From the command line, on any Docker host

```sh
git clone https://github.com/devore07/isc2-ai-security-study.git
cd isc2-ai-security-study
docker compose up -d --build
```

Set `PORT` or `BIND_ADDRESS` in a `.env` file to change where it listens.

### Create your account

1. Read the setup code from the container log: `docker compose logs study-hub`, or your container app's log view. It changes at every restart until an account exists.
2. Open `http://<host>:8080`, enter the code, and choose a username and a password of at least 12 characters.

More accounts, or a forgotten password (this also signs out that account everywhere):

```sh
docker compose exec study-hub node server.js add-user NAME
docker compose exec study-hub node server.js set-password NAME
```

### Sign in with OpenID Connect (optional)

To use an account from your own identity provider, register this site there as a **public client with PKCE** (no client secret), with the callback `https://<your study site>/api/oidc/callback`. Then set these in `.env` and run `docker compose up -d`:

```sh
OIDC_ISSUER=https://id.example.com
OIDC_CLIENT_ID=your-client-id
OIDC_REDIRECT_URI=https://study.example.com/api/oidc/callback
OIDC_NAME=Example ID
```

- `OIDC_ISSUER` must match the provider's own issuer address exactly, including any trailing slash. `OIDC_NAME` is the text on the button.
- The first sign-in creates the account, with no setup code. **Everyone the provider lets through gets one**, so limit who may use the client there.
- An existing password account is not linked. If its username matches, the provider sign-in is refused.
- Password sign-in keeps working. To give a provider account a fallback password, use `set-password` above.
- Removing someone at the provider stops new sign-ins, but not a device that is already signed in.

## Good to know

- **Use HTTPS.** Over plain HTTP your password crosses the network unencrypted, and browsers disable offline use and app install. Put it behind your reverse proxy, which must send `X-Forwarded-Proto`, and prefer access over your local network or a VPN to the open internet.
- **Backup.** Everything is in the `study-data` volume: `docker compose cp study-hub:/data ./backup`. The files hold password hashes, so treat the copy as private.
- **On a phone.** Open the site while the server is reachable and add it to the home screen (iPhone: Share, then Add to Home Screen. Android: menu, then Install app). Open it from the new icon, sign in there, and wait until the dashboard says the device can open the site offline. An installed app may not share the browser's sign-in.
- **Offline or conflicting changes** are kept in the browser and merged when the server is back. An unfinished quiz or exam, the daily goals and the exam date are single values: the device that syncs last wins.
- **Signing out** clears that browser's copy. Sessions last 90 days from last use. Ten wrong passwords lock sign-in for that username for 15 minutes; devices already signed in keep working.
- **Moving from the original site.** Browsers keep each site's data separate, so progress made on the original GitHub Pages site does not carry over.
- **Static hosting still works.** With no server behind it there are no accounts, and progress stays in the browser.

Without Docker: `node server/server.js` (Node 22), which keeps its data in `./data`. Tests: `node --test`

## Pull in updates from the original

```sh
git remote add upstream https://github.com/dinoselimovic/isc2-ai-security-study.git
git fetch upstream && git merge upstream/main
```

If you change site files, or a merge does, raise the version in the footer of `index.html` (1.0, then 1.1) and run `node --test`. It prints the new `CACHE_NAME` for `sw.js`. Devices only pick up a new version when that name changes, and the footer then shows which version a device has.

## How it was made

The content and code were written with AI (Claude), using ISC2's public exam outline and public standards such as NIST AI RMF, OWASP, MITRE ATLAS and the EU AI Act. [The fact-check log](docs/fact-check-log.md) lists corrections and their sources, and [the acronym list](docs/acronym-names.md) shows where each full name comes from. Mistakes are still possible, so check anything important against the original source.

**It contains no real exam questions.** Please don't send any, or describe what was on your exam: ISC2 candidates agree to keep exam content confidential.

## Found a mistake?

[Open an issue](https://github.com/devore07/isc2-ai-security-study/issues) or a pull request with the correction and, if you can, a link to the correct source.

## Credits

Thank you to [dinoselimovic](https://github.com/dinoselimovic), who created the original AI Security Study Hub and shared it publicly. The study guide, practice exams and site design all started there.

If you want the original, which runs in the browser with nothing to install:

- Original site: https://dinoselimovic.github.io/isc2-ai-security-study/
- Original repository: https://github.com/dinoselimovic/isc2-ai-security-study

## Disclaimer

Not affiliated with, endorsed by, or sponsored by ISC2. ISC2 is a registered trademark of ISC2, Inc. ISC2 has not published a passing score; the 70% used on the site is only a study target.
