# Comekonekt — Prototype

Prototype front-end responsive du projet Comekonekt, un espace communautaire destiné aux étudiants.

## Aperçu

Cette version permet d'explorer une première proposition d'interface :
- Fil d'actualité et création locale de publications
- Exploration de profils fictifs
- Marketplace étudiante (annonces de démonstration)
- Espace tutorat
- Interface de messagerie avec échanges simulés
- Profil étudiant
- Navigation adaptée aux mobiles
- Page d'information sur la confidentialité du prototype

## Technologies

- HTML5
- CSS3 (mobile-first / responsive)
- JavaScript natif (ES6+)

Aucun framework, compte réel, backend ou base de données n'est utilisé dans cette démonstration.

## Lancer en local

Ouvre `index.html` dans un navigateur. Pour un environnement local plus proche d'un hébergement web, tu peux aussi lancer un serveur statique depuis la racine du dépôt.

## Structure

```
Comekonekt-demo/
├── index.html
├── privacy.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .nojekyll
└── README.md
```

## Limites importantes

Les profils, annonces et conversations sont des exemples fictifs. Les publications et messages créés dans le navigateur ne sont pas persistés. Les interactions ne représentent pas encore des fonctionnalités serveur.

Ce prototype ne doit pas être utilisé pour collecter des informations réelles. L'authentification, les autorisations côté serveur, la validation des données, la protection des sessions, la base PostgreSQL, la modération, la journalisation sécurisée et les tests de sécurité restent à concevoir et implémenter avant toute mise en production.

## Hébergement

Le projet est prévu pour GitHub Pages, à partir de la branche `main` et du dossier racine (`/ `).

URL cible : https://johnjabe243.github.io/Comekonekt-demo/

L'URL ne sera active qu'après activation de GitHub Pages dans les paramètres du dépôt et fin du déploiement.
