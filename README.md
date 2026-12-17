# DarbyDesks

A directory of independent research applications. Pick the question you want to answer and open that project's repository. Download its source, extract the folder and open `index.html` in a modern browser. Start with the fictional examples. The individual README describes the formats, limits and tests.

| Question | Desk |
| --- | --- |
| What evidence was available on a given date? | [Signal Atlas](https://github.com/darbybailey/darby-desk-signals) |
| Which sources need attention? | [Horizon Scan](https://github.com/darbybailey/darby-desk-horizon) |
| Which samples satisfy the constraints? | [Materials & Compounds](https://github.com/darbybailey/darby-desk-materials) |
| Which passage supports a claim? | [Technical Briefs](https://github.com/darbybailey/darby-desk-technical-briefs) |
| What connects a filing to a patent event? | [Patents & Business](https://github.com/darbybailey/darby-desk-patents) |
| Which deadlines are approaching? | [Government](https://github.com/darbybailey/darby-desk-government) |
| Which concerns received a response? | [Public Voice](https://github.com/darbybailey/darby-desk-public-voice) |
| Where are the gaps in this collection? | [Void Atlas](https://github.com/darbybailey/darby-desk-void-atlas) |
| Where did observations occur over time? | [Geographic Atlas](https://github.com/darbybailey/darby-desk-geographic) |

## How the projects fit together

This repository contains the directory only. Each desk can be downloaded, audited, forked, tested and released independently. It owns its interface, data model, file handling and implementation. There is no common engine, workspace, account or data interchange requirement. Signal Atlas is one application.

For a searchable directory, open [index.html](index.html) locally. Searching stays on the page. Opening a repository goes to GitHub.

## Maintain the directory

Edit the listing in this README and the matching card in the HTML directory. Run `node --test directory.test.mjs` with Node 22 or newer to check that the listings agree. This check is offline and does not verify remote availability.

[Apache License 2.0](LICENSE) covers this directory. Each linked project has its own license file.
