# FilePico Skills

Find the right FilePico browser tool by task and language. This package maps 58 tools to 406 localized links. It can work from its bundled catalog or query the public FilePico MCP server for links. You choose the files and download the result in your own browser. The skill does not perform conversions in the editor.

## Démarrage

Décompressez l’archive en conservant les dossiers cachés. Choisissez une seule méthode par client pour éviter les doublons. Les commandes ci-dessous partent de la racine du dossier extrait, sauf indication contraire.

### Skills.sh · compétence seule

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

Le paquet est destiné aux essais locaux. Avant diffusion publique, choisir les conditions de redistribution, vérifier le plugin dans Cursor et soumettre séparément les intégrations souhaitées. Aucun référencement automatique n’est garanti.
