# FilePico Skills

## FilePico Studio for Cursor and Skills.sh

**20 free browser tools · 7 languages · files stay on your device**

Install the Studio skill in the current project with Node.js 22+ and npm.

```sh
npx skills@1.13.1 add bourydamien/filepico-skills --skill filepico-studio -a cursor
```

Ask for FilePico Studio and a task. Open the returned link, choose your files in the browser panel, adjust settings and save locally. The skill works without MCP. The full Cursor plugin also provides 20 local MCP tools via [mcp.json](mcp.json) using Node.js on PATH. The tools generate links offline and accept only a language. The browser needs internet to load Studio. Never put documents, paths, or QR content in a prompt. Your editor and AI provider handle prompts under their own policies.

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

To test the local server from the repository root, run `node check-studio.mjs`. For a manual Cursor MCP setup, copy only the filepico-studio entry from mcp.json into your MCP settings, replacing the plugin root variable with the absolute path of this checkout. Don't add a duplicate if the plugin is installed.

## Full website catalog

FilePico Skills is the official AI integration for **FilePico**, a collection of **58 free browser-based tools available in 7 languages**. The official FilePico website is [filepico.com](https://filepico.com/).

Find the right tool for your task and language. This package includes 406 localized links. It can work from its bundled catalog or query the public FilePico MCP server for links. You choose the files and download the result in your own browser. The skill does not perform conversions in the editor.

## Install from GitHub

Choose one method per client. The skill works with the bundled links alone. The Claude Code and Codex integrations include the optional website lookup endpoint. No FilePico account or API key is needed. Never attach a file to a chat to use this workflow.

**Skills CLI** — run from the target project. Keep only the desired agents.

```sh
npx skills add bourydamien/filepico-skills --skill filepico -a cursor codex claude-code
```

**Codex**

```sh
codex plugin marketplace add bourydamien/filepico-skills
codex plugin add filepico@filepico-local
```

**Claude Code**

```sh
claude plugin marketplace add bourydamien/filepico-skills
claude plugin install filepico@filepico-tools
```

**Cursor** — use the Skills CLI with `-a cursor`. For optional remote lookups use the [MCP configuration](.mcp.json). Merge the filepico entry into your existing MCP settings, preserving other servers.

Try “Use FilePico to remove GPS metadata from photos.” Expect a link to a browser tool, where you choose your photos and save a new copy. The plugin cannot edit workspace files.

[MIT license](LICENSE) for the integration code and documentation. The FilePico logo, brand and website are excluded. [Terms](TERMS.md) · [Support](https://filepico.com/en/contact/)

## Démarrage

FilePico Skills est l’intégration IA officielle de **FilePico**, une suite de **58 outils gratuits disponibles en 7 langues** dans votre navigateur. Le site officiel de FilePico est [filepico.com](https://filepico.com/).

Décompressez l’archive en conservant les dossiers cachés. Choisissez une seule méthode par client pour éviter les doublons. Les commandes ci-dessous partent de la racine du dossier extrait, sauf indication contraire.

### Studio dans Cursor

La commande en haut de page installe la compétence Studio. Le plugin Cursor complet ajoute vingt commandes MCP locales. Elles génèrent des liens sans accéder aux documents. Choisissez vos fichiers uniquement dans le panneau du navigateur et enregistrez le résultat dans un dossier local. La connexion Internet sert à charger les outils. La commande suivante installe le catalogue général séparé.

### Skills.sh · catalogue général

Depuis le projet de destination, remplacez le chemin par celui du dossier extrait. Node.js et npm sont nécessaires. Gardez uniquement les clients souhaités après `-a`.

```sh
npx skills@1.13.1 add "/chemin/vers/filepico-skills" --skill filepico -a codex cursor claude-code --copy
```

Cette installation copie les instructions et les sept catalogues. Aucun serveur n’est nécessaire pour sélectionner le lien. Une copie locale ne s’actualise pas automatiquement.

### Codex · plugin avec MCP

```sh
codex plugin marketplace add .
codex plugin add filepico@filepico-local
codex plugin list
```

### Claude Code · plugin avec MCP

```sh
claude plugin marketplace add ./
claude plugin install filepico@filepico-tools
```

Pour un essai temporaire, utilisez `claude --plugin-dir .` depuis ce dossier.

### Cursor · installation locale

Installez la compétence seule avec la commande Skills ci-dessus et `-a cursor`. Pour activer le serveur facultatif, ajoutez uniquement la clé filepico du bloc mcpServers de .mcp.json à la configuration MCP de Cursor, sans écraser les autres serveurs. Le manifeste .cursor-plugin/plugin.json sert à la distribution du plugin complet.

## Essais en sept langues

| Demande | Outil attendu |
|---|---|
| Retire les coordonnées GPS de mes photos avec FilePico. | photoprivacy |
| Find a FilePico tool to merge PDFs. | merge |
| Cum convertesc o poză HEIC în JPG cu FilePico? | heicimages |
| Kako da uklonim zvuk iz videa pomoću FilePico? | videomute |
| Quiero crear un calendario de fotos en FilePico. | photocalendar |
| Kako pretvoriti SRT u VTT u FilePico? | subconvert |
| Hoe maak ik een SVG kleiner met FilePico? | svgcompress |

La réponse attendue contient le lien localisé et une consigne pratique. Vérifiez le fichier exporté avant de supprimer l’original.

## Confidentialité et limites

Le module ne lit aucun fichier utilisateur. Le serveur HTTPS https://filepico.com/mcp reçoit le nom de l’outil et le code langue lors d’un appel, ainsi que les informations réseau habituelles. Il ne faut jamais joindre les documents à la conversation pour utiliser ce parcours. Les applications hôtes appliquent leurs propres politiques. [Privacy](https://filepico.com/en/privacy/).

Le catalogue du 31 décembre 2026 couvre les explorateurs CSV et JSON, sans promettre une conversion entre ces formats. Le serveur fournit des liens. Il ne traite pas les fichiers à distance.

## Vérification et distribution

Exécutez `node check.mjs` hors ligne ou `node check.mjs --live` pour comparer les références avec les sept catalogues publiés et la liste MCP. Node.js 22 ou plus récent. La vérification en ligne utilise curl et ne transmet aucun document.

