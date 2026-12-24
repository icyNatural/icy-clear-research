# Icy Clear Research

**Chad Hamilton · Independent researcher and creative technologist**

[Open the research journal](https://icy-clear-research.vercel.app/) · [About me](https://icy-clear-research.vercel.app/#about) · [GitHub profile](https://github.com/icyNatural)

I build software to investigate questions I can hear, see or test. This repository holds the public journal and its interactive instruments.

## Try the first study

Open [What does a curve sound like?](https://icy-clear-research.vercel.app/#instrument), press **Listen**, and switch between **3:2** and **5:4**. The low tone stays at 220 Hz. The other tone changes from 330 Hz to 275 Hz. The curve closes after two cycles of the low tone in the first case and four in the second.

## Journal

| Entry | Question | Type |
| --- | --- | --- |
| 001 | [What does a curve sound like?](https://icy-clear-research.vercel.app/#curve) | Interactive study |
| 002 | [How long does a ping stay a ping?](https://icy-clear-research.vercel.app/#ping) | Proposed listening test |
| 003 | [Where does recall turn into invention?](https://icy-clear-research.vercel.app/#recall) | Local AI prototype |
| 004 | [What changes when a tool comes within reach?](https://icy-clear-research.vercel.app/#possibility) | Interactive exhibition |
| 005 | [When is a sentence clear enough to act on?](https://icy-clear-research.vercel.app/#language) | Field note |
| 006 | [What gets lost in a single readiness score?](https://icy-clear-research.vercel.app/#energy) | Interface study |

## Run locally

Run `python -m http.server 8000 --directory site --bind 127.0.0.1` from the repository root and open [localhost](http://127.0.0.1:8000/). The site uses the browser’s Canvas and Web Audio APIs. It has no package dependencies.

## Add a study

Append an entry to the `entries` array in [site/journal.js](site/journal.js). Use a unique, stable ID so readers can return to a specific note. Describe the question, what you changed, what you observed and what remains uncertain. Label proposed tests explicitly. Link public evidence when available.

[Original research statement](original-research-statement.md)

## Research typography

The visual system separates variable Saira (research questions, navigation and tabular instrument measurements), Atkinson Hyperlegible Next (body and journal metadata), and Noto Sans Math (missing scientific symbols). All font assets are self-hosted without third-party font requests; see [font licenses](site/fonts/).

Headings use adjustable width and weight instead of ornamental serif/italic accents. Reading text remains sentence case, with responsive wrapping on narrow screens. Canvas, audio, journal entries and routing remain unchanged.
