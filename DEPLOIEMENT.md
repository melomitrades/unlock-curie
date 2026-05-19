# 🚀 Guide de déploiement — L'Énigme du Laboratoire Curie

## Prérequis
- Node.js 18+ installé sur votre machine
- Comptes créés sur : GitHub, Vercel, Neon

---

## ÉTAPE 1 — Configurer la base de données Neon

1. Aller sur **console.neon.tech**
2. Cliquer **"New Project"**
   - Nom : `unlock-curie`
   - Région : `EU West` (Frankfurt)
3. Une fois créé, aller dans **"Connection Details"**
4. Copier la **"Connection string"** — elle ressemble à :
   ```
   postgresql://user:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```
5. **Garder cette chaîne pour l'étape 3**

---

## ÉTAPE 2 — Configurer le projet en local

```bash
# Aller dans le dossier du projet
cd unlock-curie

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env.local
```

Ouvrir `.env.local` et remplir :
```
DATABASE_URL=postgresql://... (coller la connection string de Neon)
ADMIN_SECRET=un_mot_de_passe_que_vous_choisissez
```

---

## ÉTAPE 3 — Initialiser la base de données

```bash
npm run db:push
```

Vous devriez voir : `✅ Tables créées avec succès`

---

## ÉTAPE 4 — Tester en local

```bash
npm run dev
```

Ouvrir http://localhost:3000

- Tester la page de connexion élève
- Vérifier qu'une salle fonctionne
- Tester le tableau de bord sur http://localhost:3000/admin

---

## ÉTAPE 5 — Créer le dépôt GitHub

```bash
# Initialiser git
git init
git add .
git commit -m "Initial commit — Unlock Curie"

# Sur github.com : créer un nouveau repository "unlock-curie" (privé recommandé)
# Puis :
git remote add origin https://github.com/VOTRE_USERNAME/unlock-curie.git
git branch -M main
git push -u origin main
```

---

## ÉTAPE 6 — Déployer sur Vercel

1. Aller sur **vercel.com** → **"Add New Project"**
2. Cliquer **"Import Git Repository"** → sélectionner `unlock-curie`
3. Framework : **Next.js** (détecté automatiquement)
4. Cliquer **"Environment Variables"** et ajouter :
   - `DATABASE_URL` = votre connection string Neon
   - `ADMIN_SECRET` = votre mot de passe admin
5. Cliquer **"Deploy"**

⏳ Le déploiement prend ~2 minutes.

Vercel vous donnera une URL du type : `unlock-curie.vercel.app`

---

## ÉTAPE 7 — Vérifier le déploiement

1. Ouvrir l'URL Vercel
2. Créer une session de test (votre nom + classe test)
3. Résoudre une énigme et vérifier un code
4. Vérifier le tableau de bord sur `/admin`

---

## Utilisation en classe

**Distribuer aux élèves :**
- L'URL : `https://unlock-curie.vercel.app`
- Ils saisissent leur classe et leur nom

**Suivre la progression :**
- Tableau de bord : `https://unlock-curie.vercel.app/admin`
- Mot de passe : celui que vous avez choisi dans `ADMIN_SECRET`

**Ce que vous voyez dans le tableau de bord :**
- Nombre de salles déverrouillées par élève
- Nombre d'indices utilisés
- Nombre d'essais ratés par salle
- Temps total de jeu
- Si le jeu est terminé

---

## Mises à jour

Pour modifier une énigme, changer son texte dans `lib/gameData.js` puis :

```bash
git add .
git commit -m "Modification énigme X"
git push
```

Vercel re-déploie automatiquement en ~1 minute.

---

## Structure du projet

```
unlock-curie/
├── app/
│   ├── api/
│   │   ├── admin/route.js     ← API tableau de bord
│   │   ├── progress/route.js  ← API sessions élèves
│   │   └── verify/route.js    ← API vérification codes
│   ├── admin/page.js          ← Tableau de bord prof
│   ├── game/
│   │   ├── GameClient.js      ← Logique principale
│   │   └── page.js
│   ├── globals.css
│   └── layout.js
├── components/
│   ├── EnigmeCard.js          ← Carte d'une énigme
│   ├── FinalScreen.js         ← Écran code final
│   ├── LoginScreen.js         ← Connexion élève
│   ├── RoomMap.js             ← Navigation entre salles
│   └── RoomView.js            ← Vue d'une salle
├── lib/
│   ├── db.js                  ← Client Neon
│   ├── db-init.js             ← Script init BDD
│   └── gameData.js            ← Toutes les énigmes ✏️
├── .env.example
├── .gitignore
└── package.json
```

---

## Dépannage

**Erreur "DATABASE_URL manquant"**
→ Vérifier que `.env.local` existe et contient bien la variable

**Les tables n'existent pas**
→ Relancer `npm run db:push`

**Code incorrectement refusé**
→ Vérifier que les espaces sont bien absents dans la saisie (le champ est limité aux chiffres)

**Tableau de bord vide**
→ Vérifier le mot de passe ADMIN_SECRET (sensible à la casse)
