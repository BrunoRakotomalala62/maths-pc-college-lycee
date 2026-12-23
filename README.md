# MATHÉMATIQUES & PHYSIQUE-CHIMIE — Collège et Lycée

Application web éducative pour Madagascar : **leçons, exercices corrigés, sujets types, sujets BEPC et sujets Baccalauréat** en Mathématiques et Physique-Chimie uniquement.

## Version en ligne

https://maths-pc-college-lycee.netlify.app

## Fonctionnalités

- Grand titre **MATHÉMATIQUES & PHYSIQUE-CHIMIE** avec logo aux couleurs de Madagascar (rouge, blanc, vert) et mention *Repoblikan'i Madagasikara*
- Deux matières seulement : **Mathématiques** et **Physique-Chimie**
- Cinq catégories : **Leçons** · **Exercices** (corrigés) · **Sujets types** · **Sujets BEPC** · **Sujets Bacc**
- Sélection du niveau : **Collège (6e–3e)** / **Lycée (2nde–Tle)**
- Corrections masquées/affichables (pédagogie)
- 100 % hors ligne, aucune dépendance, aucune permission

## Contenu

- **50 contenus** : 14 leçons, 16 exercices corrigés, 4 devoirs types, 2 sujets BEPC complets, 2 sujets Bacc complets
- Programmes alignés sur le cursus malgache (BEPC 3e, Bacc séries C/D)

## Ajouter du contenu

Tout le contenu se trouve dans `data-math.js` et `data-pc.js`. Chaque entrée suit ce modèle :

```js
{
  titre: "...",
  classe: "3e",
  contenu: [ { p: "texte" }, { formula: "formule" }, { list: ["..."] }, { box: "à retenir" } ],
  exercice: "...",
  questions: ["..."],
  correction: "..." // ou tableau
}
```

## Fichiers

```
├── index.html      # Structure et logo Madagascar
├── style.css       # Styles (couleurs Madagascar)
├── data-math.js    # Contenus Mathématiques
├── data-pc.js      # Contenus Physique-Chimie
└── app.js          # Navigation
```

## En faire une app Android (APK)

Le projet est un site statique : encapsulez-le avec [Capacitor](https://capacitorjs.com) :

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
# capacitor.config.json : { "appId": "mg.edu.mathspc", "appName": "Maths-PC Collège Lycée", "webDir": "." }
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
