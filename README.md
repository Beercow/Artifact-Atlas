# Artifact Atlas

**Plan Windows forensic collections with MITRE ATT&CK® Enterprise.** Start with a technique to find evidence sources, or start with an artifact to see which behaviors it can help you investigate. Build a collection plan with Windows paths, event channels, recommended parsers, KAPE targets and KAPE modules.

[Try the live demo](https://beercow.github.io/Artifact-Atlas/) · [Run locally](#run-locally) · [Deploy to GitHub Pages](#deploy-to-github-pages) · [Contribute](#contribute-to-the-catalog)

Artifact Atlas runs in your browser. It needs no backend, database, API key or build step. It generates recommendations and exports. Collection and parsing happen separately with your own tools.

## Walkthrough — Investigate PowerShell activity

Suppose you found a PowerShell Prefetch file. What else would help you determine which commands ran?

1. Open **ATT&CK matrix**, search for `T1059.001` and select **PowerShell**.
2. Review the linked artifacts and their evidence ratings. Three useful sources are shown below.
3. Select **+ Add to plan**. Add any other techniques you want to investigate.
4. Open **Collection** to review the combined plan. Export the CSV for your case notes or download separate lists of KAPE targets and modules.

| Evidence source | Rating for T1059.001 | What to look for | KAPE target | KAPE module |
| --- | --- | --- | --- | --- |
| PowerShell Operational log, event 4104 | Direct | Reassemble multipart script blocks to recover logged content. A logged block alone cannot establish that a command succeeded. | `EventLogs` | `EvtxECmd` |
| Security log, event 4688 | Direct | Identify the PowerShell process and its creator. Command arguments depend on the audit configuration. | `EventLogs` | `EvtxECmd` |
| Prefetch | Supporting | Compare executable run times with the event logs. Prefetch lacks full command arguments and user attribution. | `Prefetch` | `PECmd` |

The two log sources share a target and module. Both sources remain in the plan, while each KAPE name appears once in its respective download. Check the target paths, installed modules, parser dependencies and log retention before collecting.

## Read the matrix

The matrix includes all active Enterprise techniques and sub-techniques marked for Windows in the selected release. A cell's count shows how many artifacts match the current filters. **Unmapped** highlights gaps in the catalog. A zero does not rule out forensic evidence on a host.

Evidence strength applies to a specific **artifact and technique pair**. It describes what a relevant record can establish. No rating by itself establishes malicious intent.

| Rating | Interpretation |
| --- | --- |
| **Direct** | A record can document the core action under investigation. |
| **Supporting** | A record can corroborate the action when combined with other evidence. |
| **Context** | A record can help establish a baseline, narrow a timeline or suggest a lead. |

- **ATT&CK matrix** lets you filter by tactic, artifact type, coverage and strength. Search by technique ID, name, path, KAPE target or module.
- **Artifacts** lets you work backward from a source to its associated techniques, locations and parsing guidance.
- **Artifact Manager** lets you add and edit records, including sources that have no technique assignment yet.
- **Collection** ranks sources by their strongest mapping and then by how many selected techniques they cover. It includes all mappings for the selected techniques, even those hidden by matrix filters, and flags selections with no mapped sources.

Use **Export layer** to open the filtered results in [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/). Each technique's score is its matching artifact count. Use the collection CSV when you need the underlying paths, parsers and exact ATT&CK release.

## Catalog and ATT&CK versions

Version 2.6 ships with **143 artifacts**, covering all 132 tiles in [mthcht's Windows DFIR mind map](https://raw.githubusercontent.com/mthcht/awesome-lists/refs/heads/main/Lists/CheatSheets/mthcht/windows_dfir_artifacts_collection_mindmap_high_resolution.jpg). The shared catalog contains 421 mappings across 82 distinct technique and sub-technique IDs. The KAPE indexes contain 395 targets and 45 modules.

| Bundled Enterprise release | Active Windows techniques and sub-techniques |
| --- | ---: |
| 20.2 (default) | 479 |
| 19.2 | 474 |
| 18.1 | 472 |
| 17.1 | 463 |

Choose a release from the **ATT&CK** menu. **Compare releases** shows additions, changes and retirements and lets you export the differences as CSV. A modification can reflect a metadata change.

When MITRE identifies a clear replacement for a retired ID, Atlas translates the mapping for the selected release and preserves the original ID in the shared catalog. Ambiguous mappings stay inactive until you select a compatible release.

## Run locally

Download and extract the repository, then run one of these commands from the directory containing `docs/`. Python 3 provides the local web server.

**Windows PowerShell**

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory docs
```

**macOS or Linux**

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Press Ctrl+C in the terminal to stop the server.

The bundled catalogs and ATT&CK snapshots work offline. External reference links require internet access. If you open `docs/index.html` directly, select all four JSON files in `docs/` together when prompted. Browser storage for local files can vary, so use the local server for ongoing work.

## Deploy to GitHub Pages

1. Commit the extracted repository contents to the root of your `main` branch. Confirm that `docs/index.html` is present. Include `.github/workflows/` if you want the scheduled catalog checks.
2. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose **main** and **/docs**, then select **Save**.
4. Open the URL shown in Pages after deployment. Check that you can switch ATT&CK releases and open an artifact.

For a deployment that runs tests first, choose **GitHub Actions** as the Pages source and move [optional/pages.yml](optional/pages.yml) to `.github/workflows/pages.yml`.

**Upgrading from v2.5** — Back up your browser edits and preserve your repository's `docs/mappings.json`. Migrate any hand edits from `docs/data.js` into the catalog files before updating. Copy the remaining v2.6 files, including the new artifact and KAPE indexes. Update any activated copy of the optional Pages workflow.

## Back up or move your work

Local edits live in the current browser profile and site origin. Changing the hostname, protocol or port can make them appear missing. Clearing site data can erase them. Atlas never pushes browser edits to GitHub.

| What to save | Export on the original site | Restore on the destination site |
| --- | --- | --- |
| Artifact definitions, including private edits | **Artifact Manager → Export artifacts** | **Artifact Manager → Import JSON or CSV** |
| Custom technique links and ratings | **Mappings & CSV → Export custom** | Import the CSV in **Mappings & CSV** |

Import artifacts first so their names are available when you restore mappings. Review the preview before applying an artifact import. Matching names replace the full local record. Verify your edits on the destination before clearing the original browser data.

## Contribute to the catalog

### Add an artifact

1. Open **Artifact Manager → Add artifact**. Enter a unique name, choose a category and provide one path, registry key or event channel per line.
2. Add interpretation notes, relevant Windows or application versions, parser guidance and references. Select KAPE targets for collection and modules for processing where applicable.
3. Use **+ Technique** to add each link and choose its strength. You can also save the artifact without links and find it later under **Unmapped**.
4. Select **Save artifact** and verify the result in **Artifacts**. For a mapping to an existing source, use **Mappings & CSV → + New mapping**.

For bulk changes, start with the corresponding CSV template. Keep names consistent across both files. A mapping can override the artifact's default path, parser or KAPE selections for a particular technique.

### Submit a pull request

1. Refresh the app to load the latest shared catalog. Open **Artifact Manager → Prepare for GitHub** and select the records you want to share.
2. Download `artifacts.json` and, when offered, `mappings.json`. The second file includes all local links for the selected records. For individual mapping changes, use **Mappings & CSV → Download mappings.json** after selecting the edits.
3. Compare the downloaded files against the latest files under `docs/`. These are complete catalogs. Preserve unrelated updates and remove any private paths, case details or internal URLs.
4. Commit the reviewed files together, run the checks below and open a pull request. Include the source, tested platform, evidence rationale and any collection limitations.

Use a clean browser profile to verify the shared result without local overrides.

### Catalog files

| File | Purpose |
| --- | --- |
| [artifacts.json](docs/artifacts.json) | Source names, categories, locations, descriptions, parsers, references and default KAPE selections |
| [mappings.json](docs/mappings.json) | Technique IDs linked to artifacts by exact name, with ratings and optional overrides |
| [kape-targets.json](docs/kape-targets.json) | KAPE target names and paths to `.tkape` definitions |
| [kape-modules.json](docs/kape-modules.json) | KAPE module names, `.mkape` paths, executables and review notes |
| [data.js](docs/data.js) | Category order, technique guidance and pinned KapeFiles revision |

When renaming an artifact by hand, update every matching name in the mappings file.

## Maintenance

Run the checks from the repository root with Node.js 24 and Python 3.

```sh
node tests/check.cjs
node tests/loader.cjs
node tests/versions.cjs
node tests/artifacts.cjs
python3 tests/kape_monitor.py
```

On Windows, substitute `py` for `python3`. Review the expected counts in the tests when intentionally changing a snapshot.

Both workflows support manual runs from **Actions**. Scheduled runs require Actions on the default branch and permission to push an update branch and open pull requests. Adjust references to `main` if your branch has a different name.

| Workflow | Monday schedule | Review before merging |
| --- | --- | --- |
| [Update ATT&CK](.github/workflows/update-attack.yml) | 11:21 UTC | Checks major versions 17 onward for new point releases, retains existing snapshots, rebuilds the release index and runs tests. |
| [Monitor KapeFiles](.github/workflows/monitor-kape.yml) | 11:41 UTC | Compares upstream changes with the saved revision and proposes a [change report](monitoring/kape-changes.md) and updated baseline. |

Merging a KapeFiles report advances the monitoring baseline only. Review affected definitions separately before changing the bundled indexes, pinned revision or mapping recommendations. Individual definition links use the pinned revision. The footer links open the upstream [Targets](https://github.com/EricZimmerman/KapeFiles/tree/master/Targets) and [Modules](https://github.com/EricZimmerman/KapeFiles/tree/master/Modules) directories.

## License

Artifact Atlas is distributed under the [MIT License](LICENSE). Copyright © 2026 Brian Maloney.

Third-party content remains subject to its respective terms.

## Attribution

- [MITRE Enterprise ATT&CK STIX data](https://github.com/mitre-attack/attack-stix-data/tree/master/enterprise-attack) supplies the Windows techniques and release history. ATT&CK® is a registered trademark of The MITRE Corporation. See the [MITRE license](docs/ATTACK-LICENSE.txt) for terms covering that content.
- [mthcht's Windows DFIR Artifacts MindMap](https://raw.githubusercontent.com/mthcht/awesome-lists/refs/heads/main/Lists/CheatSheets/mthcht/windows_dfir_artifacts_collection_mindmap_high_resolution.jpg) provides the source inventory for the original catalog.
- [Eric Zimmerman's KapeFiles](https://github.com/EricZimmerman/KapeFiles) supplies target and module definitions. The package includes no KAPE executable or forensic parser.

The mappings and ratings are independent analyst judgments.
