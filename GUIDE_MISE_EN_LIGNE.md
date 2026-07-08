# Guide de mise en ligne — Site KB Agency

Ce guide t'explique, étape par étape, comment mettre ton site en ligne gratuitement
et activer le formulaire de contact. Aucune connaissance technique avancée nécessaire.

---

## 1. Avant de commencer

Ton site est un projet **React + Vite**. Pour le faire fonctionner sur ton ordinateur,
il te faut **Node.js** installé (https://nodejs.org — prends la version "LTS").

Ensuite, ouvre un terminal dans le dossier du projet et lance :

```
npm install        (à faire une seule fois, installe les outils)
npm run dev         (lance le site en local pour le tester : http://localhost:5173)
npm run build       (crée la version finale du site dans le dossier "dist")
```

Le dossier **`dist/`** est celui qu'on met en ligne.

---

## 2. Activer le formulaire de contact (2 minutes, gratuit)

Par défaut, quand un visiteur remplit le formulaire, ça ouvre son logiciel mail.
C'est fonctionnel, mais pour recevoir les demandes **directement dans ta boîte mail**
sans que le visiteur ait à faire quoi que ce soit, fais ceci :

1. Va sur **https://web3forms.com**
2. Entre ton email : `kb.agency@outlook.com`
3. Tu reçois une **clé d'accès** (Access Key) par email — c'est gratuit et illimité
4. Ouvre le fichier `src/config/site.ts`
5. Trouve la ligne `web3formsKey: "VOTRE_CLE_ICI",`
6. Remplace `VOTRE_CLE_ICI` par ta vraie clé (garde les guillemets)
7. Relance `npm run build`

C'est tout. Les demandes arriveront maintenant directement sur ton email.

---

## 3. Acheter ton nom de domaine (~8-15€/an)

1. Va sur **https://www.ovhcloud.com** (hébergeur français)
2. Cherche le domaine que tu veux (ex : `kb-agency.fr` ou `kb-agency.com`)
3. Achète-le à **ton nom** (tu en restes propriétaire)

> Astuce : le `.fr` est souvent moins cher que le `.com`.

---

## 4. Mettre le site en ligne sur Cloudflare Pages (gratuit)

Cloudflare Pages héberge ton site gratuitement, avec HTTPS et protection incluse.

### Méthode simple (glisser-déposer)

1. Crée un compte gratuit sur **https://pages.cloudflare.com**
2. Clique sur **"Create a project"** puis **"Direct Upload"**
3. Donne un nom au projet (ex : `kb-agency`)
4. Glisse-dépose le contenu du dossier **`dist/`** (pas le dossier lui-même, son contenu)
5. Clique sur **"Deploy"**

Ton site est en ligne en quelques secondes, sur une adresse type
`kb-agency.pages.dev`.

### Relier ton nom de domaine

1. Dans ton projet Cloudflare Pages, va dans **"Custom domains"**
2. Ajoute ton domaine (ex : `kb-agency.fr`)
3. Cloudflare te donne des instructions pour connecter le domaine OVH
   (généralement en changeant les "serveurs DNS" chez OVH)

> À chaque fois que tu modifies le site, refais `npm run build` et ré-uploade le dossier `dist/`.

---

## 5. Avant de partager le lien — à personnaliser

Dans le fichier `index.html`, remplace l'adresse provisoire `https://kb-agency.fr/`
par ton vrai domaine (il apparaît à plusieurs endroits : `canonical`, `og:url`, `og:image`).
Ça garantit que l'aperçu s'affiche correctement quand tu partages ton lien sur
WhatsApp, Facebook ou par SMS.

---

## Récapitulatif des fichiers importants

- `src/config/site.ts` → tout le contenu du site (textes, prix, coordonnées, clé du formulaire)
- `index.html` → titre, description et aperçu de partage (SEO)
- `public/` → les images (logo, fond, aperçu de partage)
- `dist/` → la version finale à mettre en ligne (générée par `npm run build`)

---

Besoin d'aide sur une étape ? Reviens me voir, on la fait ensemble.
