---
name: filepico-studio
description: Help users compress, resize, convert or redact photos, merge, edit or sign PDFs, or make a QR code with FilePico Studio. Use when users want browser-local processing or ask for FilePico Studio. Supports English, français, español, română, srpski, hrvatski and Nederlands.
---

# FilePico Studio

Return a single localized tool link and a short instruction. The user performs the operation on their device. Never claim that a link processed a document.

1. Choose the requested language or the conversation language. Map regional variants to en, fr, es, ro, sr, hr or nl. Default to en. Ask which task only if the choice is ambiguous.
2. Find the operation in [the bundled catalog](references/catalog.json). The keys in tools are the only valid IDs. Use languages[lang].labels[id] as the title. Distinguish photo metadata (metadata) from PDF metadata (clean), and reordering or rotating (order) from merging documents (merge).
3. Return a clickable link to https://studio.filepico.com/#LANG/ID with the two placeholders replaced. Alternatively use the matching filepico_studio_ID tool with lang only, or run the bundled script from this skill directory with fixed catalog values, e.g. `node scripts/studio.mjs merge fr`. No command or account is required for the direct link.
4. Explain the next action in the user's language. Select originals inside the panel, adjust settings and save a local copy. For QR, enter content only in the panel. For a size target, ask the user to enter it there and verify the exported size. For PDF signing, clarify that the mark is visual. Check results before sharing.

Never read workspace documents, accept attachments, include paths or content in links, or send QR text to a tool. Never paste an export into chat. Do not fetch a file on behalf of the user. An internet connection loads the browser application. Processing runs in its tab.

## Example

« Fusionne mes PDF en français » → [Fusionner des PDF](https://studio.filepico.com/#fr/merge). Sélectionne les PDF dans le panneau, vérifie leur ordre puis enregistre le résultat sur ton appareil.
