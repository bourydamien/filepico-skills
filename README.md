# FilePico Studio · 1.2.0

**20 free browser tools · 7 languages · files stay on your device**

**[FilePico for AI](https://filepico.com/en/ai/)** · Installation, supported clients and privacy

[Français](https://filepico.com/ia/) · [English](https://filepico.com/en/ai/) · [Español](https://filepico.com/es/ia/) · [Română](https://filepico.com/ro/ia/) · [Srpski](https://filepico.com/sr/ai/) · [Hrvatski](https://filepico.com/hr/ai/) · [Nederlands](https://filepico.com/nl/ai/)

Choose a client below. Ask for a tool, follow its localized link, select files **in the browser panel only** and save a local copy. Don't attach files to chat. The Studio MCP server generates links locally using Node.js 22+ without dependencies. Only a language is accepted as input. FilePico needs internet to load its website and processing libraries. The AI client handles chat messages under its own policies. No FilePico account, API key or payment is required.

## Installation

These are direct installs from FilePico's repository. An official store listing is not required. Review the code before trusting a plugin. Install one method per client.

### Google Antigravity CLI

```sh
agy plugin install https://github.com/bourydamien/filepico-skills
agy plugin list
```

For the standalone IDE you can also copy the [Studio skill folder](skills/filepico-studio) to `.agents/skills/filepico-studio` in your project.

### Codex CLI

```sh
codex plugin marketplace add bourydamien/filepico-skills
codex plugin add filepico@filepico-local
codex plugin list
```

### Claude Code

```sh
claude plugin marketplace add bourydamien/filepico-skills
claude plugin install filepico@filepico-tools
claude plugin list
```

### Visual Studio Code

[Download the VSIX](https://github.com/bourydamien/filepico-skills/raw/main/dist/filepico-studio-1.2.0.vsix). In Extensions, choose **Install from VSIX…**, select the downloaded package and open the Command Palette. Type **FilePico** to pick a tool. Set `filepico.language` to change the panel language. No Copilot subscription or external Node installation is needed for the VSIX.

### Cursor and Skills CLI

```sh
npx skills@1.13.1 add bourydamien/filepico-skills --skill filepico-studio -a cursor
```

The skill alone needs no MCP configuration. The full Cursor plugin uses mcp.json. For manual setup, copy only the filepico-studio entry into your settings and replace the plugin root variable with this checkout's absolute path.

## Démarrage en français

Choisissez les commandes de votre client ci-dessus. Dans VS Code, installez le fichier VSIX depuis le menu des extensions puis tapez FilePico dans la palette de commandes. Sélectionnez **fr** dans le réglage `filepico.language`. Pour les agents IA, demandez par exemple « Ouvre FilePico Studio pour fusionner deux PDF en français ». Ouvrez le lien proposé, choisissez vos fichiers dans le navigateur et enregistrez le résultat dans un dossier local. N’envoyez aucun fichier ni contenu de code QR dans la conversation.

## Examples


| Language | Try a request | Expected tool |
|---|---|---|
| Français | Fusionne deux PDF avec FilePico Studio. | [Fusionner](https://studio.filepico.com/#fr/merge) |
| English | Use FilePico Studio to compress a photo. | [Compress](https://studio.filepico.com/#en/compress) |
| Español | Crea un código QR con FilePico Studio. | [Código QR](https://studio.filepico.com/#es/qr) |
| Română | Redimensionează o fotografie cu FilePico Studio. | [Redimensionare](https://studio.filepico.com/#ro/resize) |
| Srpski | Promeni redosled PDF stranica uz FilePico Studio. | [Stranice](https://studio.filepico.com/#sr/order) |
| Hrvatski | Pretvori HEIC u JPG uz FilePico Studio. | [HEIC](https://studio.filepico.com/#hr/heic) |
| Nederlands | Verwijder fotometadata met FilePico Studio. | [Metadata](https://studio.filepico.com/#nl/metadata) |

[All 20 tools and localized labels](skills/filepico-studio/references/catalog.json) · [Studio privacy](https://studio.filepico.com/privacy) · [Terms](https://studio.filepico.com/terms)

## Catalog and checks

The separate filepico skill provides 406 bundled links for the full set of 58 website tools. The previous website lookup configuration is available for manual use in catalog-optional.json. It is not enabled by these plugins. If manually configured, live lookups send the tool identifier and language to filepico.com. Keep filenames, paths and content out of requests.

Run `node check.mjs`, `node check-studio.mjs` and `node editors/test.mjs` at the repository root. See [VS Code](editors/vscode/README.md) for editor details. Regenerate its manifests and translations with `node editors/build.mjs`, then package from editors/vscode with `vsce package --no-dependencies`.

[MIT](LICENSE) covers integration code and documentation. The website, logo and brand are excluded. [Terms](TERMS.md) · [Support](https://filepico.com/en/contact/)
