# Artifact Atlas | Windows DFIR

Explore Windows forensic artifacts by ATT&CK technique, compare evidence strength and create a collection plan. The browser runs the app directly. No backend, database, API key or package installation is required.

## KapeFiles monitoring in v2.5

To upgrade v2.4, copy only these five files into your repository. Include the hidden .github folder and retain the directory structure.

- .github/workflows/monitor-kape.yml
- scripts/check_kape.py
- tests/kape_monitor.py
- monitoring/kape-revision.txt
- monitoring/kape-changes.md

The monitor runs Mondays at 11:41 UTC. Use **Actions → Monitor KapeFiles → Run workflow** to check immediately. GitHub Actions must be enabled on the default branch. The workflow needs permission to push an update branch and open a pull request. If automatic pull requests are disabled, open one from the generated atlas/kape- branch. An unchanged revision produces only a run summary.

The script reads the recursive Git trees of [KapeFiles](https://github.com/EricZimmerman/KapeFiles) on master and at the last reviewed revision. It compares file paths and hashes, including targets, modules and other files. Unique identical-content moves are identified as renames. It lists references from the bundled catalog and shared mappings. It cannot inspect private browser overrides or verify how a changed parser behaves. No KAPE binaries or upstream scripts are run.

Read [the latest report](monitoring/kape-changes.md). Merging a review advances the baseline and preserves the previous report in Git history. It does not change the target or module index, the catalog pin, or any mapping. Review semantic changes separately before updating the app. If there are multiple pending reviews, use the newest cumulative report and close superseded branches. The GitHub check runs independently of any ChatGPT notifications.

For a local read-only check from the repository root, run `python3 scripts/check_kape.py` with Python 3 and curl. The --write option updates the two monitoring files. Run `python3 tests/kape_monitor.py` to test comparison and reference matching.

## ATT&CK versions in v2.4

Choose **ATT&CK** above the filters. The app starts with the newest bundled release and remembers your selection in that browser. The Windows matrix, tactic filters, ATT&CK links, collection plans and Navigator exports follow that choice. The tactic filter resets when you change versions. An exact ID search follows its replacement where available.

| Enterprise release | Active Windows techniques and sub-techniques | Starter mappings | Translated rows |
| --- | ---: | ---: | ---: |
| 20.2 | 479 | 421 | 16 |
| 19.2 | 474 | 421 | 16 |
| 18.1 | 472 | 421 | 0 |
| 17.1 | 463 | 421 | 0 |

These counts describe the supplied catalog of 143 sources. Use **Compare releases** to compare two snapshots in chronological order, search or filter the changes and export a CSV. Modified includes updates to STIX records even when only metadata changed. Added and removed are relative to Windows scope. Revoked and deprecated use the status in the newer snapshot.

**Mapping review** opens from the translated count. Mappings retain their original IDs in docs/mappings.json. The app follows unambiguous MITRE revoked-by relationships in memory. For example, T1070.001 becomes T1685.005. Review the scope of replacements. Several older techniques merge into T1685. If you originally selected T1685, the app holds that selection when going back to v18.1 and restores it when you return. Rows unavailable in a release remain saved. A local override takes precedence over a shared mapping, then an exact match takes precedence over a translated match. The last translated row wins if multiple translated pairs collide.

Use **Export custom** to preserve your original local rows. The active CSV and plan use displayed IDs. Navigator layers use the ATT&CK major version field and identify the exact release in the name and description. The receiving Navigator must support that major version.

### Upgrading an existing repository

1. Keep a copy of your existing docs/mappings.json and export any browser overrides. Replace the rest of docs, including the new attack directory and versions.js. Restore your own mappings.json if needed.
2. Update tests and scripts. If using the optional Pages workflow, update it from optional/pages.yml. Branch deployment from /docs continues to work.
3. Include **.github/workflows/update-attack.yml** in the repository root for scheduled updates. This hidden directory can be missed during drag-and-drop uploads. You can create the workflow at that exact path using GitHub's file editor.

### Refreshing releases

The scheduled workflow checks MITRE every Monday at 11:21 UTC and can also run from the Actions tab. It keeps existing snapshots, adds the newest point release for each major starting with 17, tests the result and proposes a pull request against main. Review the diff and merge to publish through GitHub Pages. It does not edit mappings.json or publish to a separate hosted copy.

The workflow needs permission to push its update branch and create pull requests. If GitHub Actions cannot create pull requests, review the generated branch and open the pull request yourself. Adjust main references if your default branch differs. Only enable scheduled runs in repositories you maintain.

To refresh manually, run the following from the repository root with Python 3, curl and Node.js 24 available.

```sh
python3 scripts/update_attack.py
node tests/check.cjs
node tests/loader.cjs
node tests/versions.cjs
```

Commit the generated docs/attack directory together. The updater extracts active Windows patterns, tactic order, object revisions, retired IDs and replacement links from MITRE Enterprise STIX. The app loads the local releases.js bundle produced from the JSON snapshots. No network fetch from MITRE is required at runtime. Run with --rebuild to regenerate existing snapshots from upstream. For offline use, extract the full package and follow the local instructions below.

## KAPE modules in v2.3

Open **Artifacts → Prefetch** to see the Prefetch collection target and PECmd processing module. Each processing link opens its pinned .mkape definition. Select techniques and open **Collection** to download separate target and module lists. The plan CSV includes both fields. Search the matrix by module name to see related evidence.

The starter catalog suggests 44 distinct modules across 91 sources. An additional OneDriveExplorer entry is available for custom mappings for legacy .dat files. The pinned definition describes those files, so the app does not assume it processes ODL, SyncEngineDatabase.db or Microsoft.ListSync.db. For other sources without a match, follow the manual review guidance.

Use the mapping editor or the optional kape_modules field to override defaults per technique and artifact. Separate multiple names with semicolons, for example EvtxECmd;EvtxECmd_RDP. Names are case-sensitive and omit .mkape. Blank values inherit the artifact defaults. The index in docs/data.js lists supported entries and their requirements.

The shortlists are recommendations. Check the linked file masks, expected directory layout, required binaries, scripts and batch files against your installation. A module may cover only a subset of a source. The app does not execute KAPE or include its tools.

## Appearance

Select **System**, **Light** or **Dark** in the header. System follows the device, including changes while the page is open. The browser remembers your choice when local storage is available.

## Sharing mappings through GitHub

The shared source of truth is [docs/mappings.json](docs/mappings.json). GitHub Pages serves that file alongside the app. The app reads it on each page load. Changes you make through the editor stay in your browser until you publish them yourself.

### Publish a change without writing JSON

1. Refresh the published site to load the current catalog. Add a mapping with **+ Mapping** or import a CSV under **Mappings & CSV**.
2. Open **Mappings & CSV** again. Under **Custom mappings**, check only the rows you want to share. Click **Download mappings.json**. This creates a complete proposed replacement containing the shared catalog plus those edits. Browser selections and unchecked local edits stay out.
3. Open your repository on GitHub. Navigate into **docs** and upload the downloaded file with the exact name **mappings.json**. Use a new branch and open a pull request so you can review the diff. If the shared file has changed since you downloaded it, refresh and regenerate the proposal first. Replacing a stale file can discard other contributions.
4. Review the changes for case identifiers, internal paths, usernames and other sensitive material. Merge after review. Once Pages republishes, reload in a private browsing window to verify the shared result without local overrides.
5. If you want to follow future shared updates to the same pair, remove the matching local override after verifying publication. Removing a local row never deletes a shared row.

### Edit JSON directly

The file is a JSON array. Each pair of technique ID and artifact name must be unique. Edit the matching object to change a rating, or remove its object to retire a shared link. For example, a catalog row looks like this.

```json
{
  "technique_id": "T1059.001",
  "artifact": "Prefetch",
  "strength": "Supporting"
}
```

Use Direct, Supporting or Context. Optional string fields are notes, path, parser, kape_targets, kape_modules and category. New artifact names require a path on every row. Separate KAPE names with semicolons. Escape Windows backslashes as double backslashes in JSON. With a new artifact, keep its shared metadata consistent across rows. The first row sets its catalog defaults.

For a contribution, change only the intended rows and submit a pull request. Invalid JSON, repeated pairs, unknown fields or unsupported technique IDs prevent loading. Run both Node tests below before publishing. If the published page reports a catalog error, correct the file or revert its commit.

## Publish with the GitHub website

1. Extract the ZIP. Create a GitHub repository such as **artifact-atlas** with a **main** branch.
2. Use **Add file → Upload files** or the empty repository's upload link. Drag the extracted folders and README into the upload area. Commit to main. Check that **docs/index.html** is exactly one folder below the repository root. Do not upload the ZIP itself.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/docs**, then save.
4. Open the published URL shown under Pages once deployment completes. A project site typically uses https://USERNAME.github.io/artifact-atlas/ . Updates to docs on main publish automatically.

The docs folder alone is enough for this method. The optional workflow stays inactive. If your browser skips the hidden .nojekyll file, the app uses ordinary static filenames and relative links.

## Alternative deployment with GitHub Actions

Use this option if you want tests to pass before publishing. Choose **GitHub Actions** as the Pages source instead of branch deployment. Move **optional/pages.yml** to **.github/workflows/pages.yml** in the repository root. Commit it on main. Future pushes affecting docs, tests or the workflow run the checks and publish docs. You can also select **Actions → Test and publish Artifact Atlas → Run workflow** on main. Change both main references in the YAML if you use another branch.

## Run locally on Windows

From the extracted repository root, run the following with Python 3 installed.

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/ and press Ctrl+C in the terminal to stop the server. On Linux or macOS, replace py with python3. When opening docs/index.html directly, select docs/mappings.json when prompted. Browser storage for local files varies.

## Use the app

- Search for T1059.001, select PowerShell and open a related artifact for paths, KAPE candidates and parser guidance.
- Check technique boxes, then open **Collection**. Export a plan CSV or a deduplicated list of candidate KAPE targets. Review the scope of each target before collecting anything.
- Use **Mappings & CSV** to create a mapping, download the template, validate imports and back up overrides. The required columns are technique_id, artifact and strength. New artifacts also require a path. Choose Direct, Supporting or Context.
- **Export layer** downloads Navigator JSON for the filtered view. The score counts linked artifacts. It does not measure confidence or prove malicious activity.

## Moving from another site

Custom mappings and selected techniques are stored in the current browser under the site origin. Before switching hosts, use **Mappings & CSV → Export custom** on the old site and import that CSV on the new one. Re-select techniques on the new site. Export the existing plan first if needed. Separate sites under the same GitHub Pages hostname share browser storage for this application.

Everyone with access to the site can read the shared JSON. GitHub Pages may be publicly reachable even for private repositories. Check visibility before publishing. Keep case data, credentials and sensitive exports out of the repository. The app reads mapping CSVs locally. Opening reference links visits external sites.

## Maintain and test

The static entry point is docs/index.html. Artifact defaults and the target index live in docs/data.js. Mapping, CSV, planning and export logic live in docs/logic.js. The interface uses docs/app.js and docs/atlas.css.

Run these checks from the repository root using Node.js 24. No npm install is required.

```sh
node --check docs/app.js
node tests/check.cjs
node tests/loader.cjs
node tests/versions.cjs
```

If you intentionally update the snapshot, revise the expected counts in the tests. KAPE target names are checked against a bundled index. No KAPE executable or parser is included.

## Sources and notices

- [KapeFiles module definitions](https://github.com/EricZimmerman/KapeFiles/tree/62b43d7ebe47163008310dda813c840e4619b19c/Modules)

- [Enterprise ATT&CK releases](https://github.com/mitre-attack/attack-stix-data/tree/master/enterprise-attack) and [MITRE license](docs/ATTACK-LICENSE.txt)
- [Windows DFIR Artifacts MindMap by mthcht](https://raw.githubusercontent.com/mthcht/awesome-lists/refs/heads/main/Lists/CheatSheets/mthcht/windows_dfir_artifacts_collection_mindmap_high_resolution.jpg)
- [KapeFiles target definitions](https://github.com/EricZimmerman/KapeFiles/tree/62b43d7ebe47163008310dda813c840e4619b19c/Targets)
- [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

ATT&CK® is a registered trademark of The MITRE Corporation. The analyst mappings and ratings are independent. The MITRE license applies to ATT&CK content. No project-wide open-source license has been selected.
