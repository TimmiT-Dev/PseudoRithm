# GitHub: Repository anlegen und PseudoRithm veröffentlichen

Einmalige Einrichtung, danach genügt `git push`.

## 1. Repository auf GitHub erstellen

1. Auf <https://github.com> anmelden → oben rechts **+** → **New repository**.
2. **Repository name:** `PseudoRithm` (genau so, mit großem P und R – er bestimmt die Adresse).
3. Sichtbarkeit: *Public* (GitHub Pages ist bei kostenlosen Konten nur für öffentliche Repositories verfügbar; *Private* geht mit GitHub Pro/Team).
4. **Keine** README, .gitignore oder Lizenz anlegen lassen (liegen schon im Projekt) → **Create repository**.

## 2. Projekt hochladen

Im Projektordner (dort, wo `index.html` liegt) im Terminal:

```bash
git init -b main
git add .
git commit -m "PseudoRithm: Erste Version im Repository"
git remote add origin https://github.com/<dein-github-name>/PseudoRithm.git
git push -u origin main
```

Beim ersten Push fragt Git nach den Zugangsdaten (Benutzername + *Personal Access Token* oder Anmeldung über Git Credential Manager / `gh auth login`).

> Hinweis: Die Datei `data/manual-images.js` ist ca. 5,6 MB groß – das ist für GitHub unproblematisch (Grenze 100 MB je Datei).

## 3. GitHub Pages einschalten

1. Im Repository: **Settings → Pages**.
2. Unter **Build and deployment → Source** die Option **GitHub Actions** wählen. (Nicht „Deploy from a branch“.)
3. Fertig – mehr ist nicht einzustellen. Der Workflow `.github/workflows/deploy.yml` ist schon im Projekt.

## 4. Erste Veröffentlichung prüfen

1. Reiter **Actions** öffnen: Der Lauf „Deploy to GitHub Pages“ startet automatisch nach dem Push (falls nicht: *Run workflow*).
2. Er prüft das Projekt, führt die Tests aus, baut `dist/` und veröffentlicht. Dauer etwa 1–2 Minuten.
3. Die Adresse steht danach im Lauf unter *deploy → github-pages* und in **Settings → Pages**: `https://<dein-github-name>.github.io/PseudoRithm/`
4. Öffnen und kurz prüfen: ▶ Ausführen, ein Lernmenü-Eintrag, „📄 Klausur generieren“.
   Die Offline-Einzeldatei liegt unter `…/PseudoRithm/PseudoRithm-offline.html`.

## Alltag danach

```bash
npm run verify            # lokal prüfen
git add -A && git commit -m "Was geändert wurde" && git push
```

- Push auf `main` → automatische Veröffentlichung.
- Arbeiten in einem Zweig (`git switch -c mein-feature`) → Pull Request: `ci.yml` prüft und testet, **veröffentlicht aber nichts**. Nach dem Merge in `main` wird veröffentlicht.

## Häufige Probleme

| Problem | Lösung |
| --- | --- |
| Actions-Lauf bricht bei „Deploy“ mit Berechtigungsfehler ab | Settings → Pages → Source muss **GitHub Actions** sein; Settings → Actions → General → Workflow permissions: *Read and write* nicht nötig, die Datei setzt `pages: write` selbst |
| Seite zeigt 404 | Adresse mit Groß-/Kleinschreibung prüfen (`/PseudoRithm/`), nach dem ersten Lauf 1–2 Minuten warten |
| Seite lädt, aber ohne Stil/Skripte | Jemand hat einen absoluten Pfad (`/css/…`) eingebaut → `npm run check` meldet das |
| `npm ci` schlägt in Actions fehl | `package-lock.json` fehlt oder ist veraltet → lokal `npm install` und Datei mitcommitten |
| Mehrere Downloads (Klausur) werden blockiert | Im Browser Downloads für die Seite erlauben |
