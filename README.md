# AI Security Study Hub (self-hosted fork)

A fork of [dinoselimovic/isc2-ai-security-study](https://github.com/dinoselimovic/isc2-ai-security-study) that adds:

- **Saved reading position.** Each textbook chapter reopens at the paragraph you were on, and the dashboard has a Continue reading card.
- **Self-hosting.** A small Node server with no dependencies serves the site and stores your progress, so every device picks up from the same place.

## Run it

```sh
docker compose up -d --build
```

Then open `http://<host>:8080`. Set `PORT` or `BIND_ADDRESS` in the environment or a `.env` file to change where it listens. Without Docker: `node server/server.js` (Node 22), which keeps its data in `./data`.

- **One person, no login.** Anyone who can reach the port can read and change the progress. Keep it on your LAN or Tailscale, or put a login in front of it in your reverse proxy. Do not expose it to the internet as is.
- **HTTPS is needed for offline use.** Browsers only allow the offline copy and app install over HTTPS (or `localhost`). Everything else, including saved positions, works over plain HTTP.
- **Backup.** All progress is in `state.json` in the `study-data` volume: `docker compose cp study-hub:/data/state.json .`
- **Moving from the public site.** Browsers keep each site's data separate, so progress made on the GitHub Pages site does not carry over.
- **Offline or conflicting changes** are kept in the browser and merged when the server is back. Chapters, results, flashcards and reading positions merge entry by entry. An unfinished quiz or exam, the daily goals and the exam date are single values: the device that syncs last wins.
- **Static hosting still works.** With no server behind it, progress stays in the browser.

Tests: `node --test`

## Pull in upstream updates

```sh
git remote add upstream https://github.com/dinoselimovic/isc2-ai-security-study.git
git fetch upstream && git merge upstream/main
```

If a merge changes site files, bump `CACHE_NAME` in `sw.js`.

---

# About the study guide

A free, unofficial study guide for the ISC2 AI Security pilot exam.

**Original public site: https://dinoselimovic.github.io/isc2-ai-security-study/**

- A textbook chapter for each of the six domains, plus a frameworks reference
- 240 quiz questions with an explanation after every answer
- Two full-length practice exams (160 questions, 3 hours), a half-length exam and a quick exam
- Flashcards with spaced repetition, and a review list of the questions you missed
- A study schedule built from your own exam date

It works offline after the first visit (over HTTPS) and needs no account.

## How it was made

The content and code were written with AI (Claude), using ISC2's public exam outline and public standards such as NIST AI RMF, OWASP, MITRE ATLAS and the EU AI Act. [The fact-check log](docs/fact-check-log.md) lists corrections and their sources. Mistakes are still possible, so check anything important against the original source.

**It contains no real exam questions.** Please don't send any, or describe what was on your exam: ISC2 candidates agree to keep exam content confidential.

## Found a mistake?

[Open an issue](https://github.com/dinoselimovic/isc2-ai-security-study/issues) with the question or section and, if you can, a link to the correct source.

## Disclaimer

Not affiliated with, endorsed by, or sponsored by ISC2. ISC2 is a registered trademark of ISC2, Inc. ISC2 has not published a passing score; the 70% used on the site is only a study target.
