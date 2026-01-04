# Doc Cleanup Tools (Google Docs Workspace Add-on)

A Google Docs Workspace Add-on (Apps Script) that adds a sidebar with one-click document cleanup actions:
- Set Normal text to 12px
- Remove spacing before/after paragraphs
- Set line spacing to 1
- Remove ghost blank lines after bullets
- Remove all empty lines / collapse extra empty lines
- Convert bullets to dashes
- Flatten list indentation
- Remove leading whitespace
- Remove paragraph/list indents

## Project files

- `appsscript.json` — Add-on manifest (Docs add-on + scopes + logoUrl)
- `Code.gs` — Add-on UI (CardService) + button wrappers
- `DocTools.gs` — Document cleanup logic
- `assets/logo.png` — Optional logo asset for your manifest

## Quick start (create your own add-on)

1. **Create a new Apps Script project**
   - Open a Google Doc
   - `Extensions → Apps Script`
   - Name the project

2. **Add files**
   - Copy `Code.gs` and `DocTools.gs` into the project
   - Show `appsscript.json` (Project Settings) and paste the manifest

3. **Set a valid `logoUrl`**
   - The manifest requires `addOns.common.logoUrl`
   - Upload `assets/logo.png` to your GitHub repo, then use the **raw** URL:
     - `https://raw.githubusercontent.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO_NAME>/main/assets/logo.png`

4. **Test deployment**
   - `Deploy → Test deployments`
   - Select **Google Workspace Add-on**
   - Install the test deployment
   - Open a Google Doc and run via `Extensions → Doc Cleanup Tools`

## Notes

- Uses least-privilege scope: `https://www.googleapis.com/auth/documents.currentonly`
- Avoids `doc.saveAndClose()` because it can disrupt the add-on experience.

## License

MIT
