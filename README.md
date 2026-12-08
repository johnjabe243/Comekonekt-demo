# Comekonekt — Prototype de démonstration

Prototype front-end responsive du réseau étudiant Comekonekt.

## Parcours disponibles
- Accueil et fil de communauté
- Explorer : étudiants, groupes et tutorat
- Marché étudiant
- Messages : liste de conversations et vue de discussion
- Profil accessible depuis l’avatar

## Expérience de messagerie
La démonstration utilise une typographie système (Roboto sur la plupart des appareils Android, police native équivalente sur les autres plateformes), des transitions courtes, une ouverture de conversation adaptée au mobile, des bulles entrantes/sortantes, des heures, des indicateurs de lecture et une zone de composition fixe.

L’interface de conversation adopte un thème sombre distinct du reste de l’application, avec une palette propre à Comekonekt. Les animations respectent le réglage système de réduction des mouvements.

## Navigation principale
Quatre destinations : **Accueil**, **Explorer**, **Marché** et **Messages**. Le profil est accessible depuis l’avatar. Le tutorat est regroupé dans Explorer.

## Technologies
- HTML5
- CSS3
- JavaScript natif (ES6+)
- Polices système, sans chargement de police web externe

## Lancer localement
Ouvrir `index.html` dans un navigateur. Aucun processus de compilation n’est nécessaire.

## Limites de cette démonstration
Les profils, publications, annonces et conversations sont des données de démonstration. Il n’y a pas encore de serveur, de base de données, de comptes réels ni de messagerie persistante. Les messages saisis restent uniquement dans la page et disparaissent au rechargement. Ne saisir aucune information personnelle ou confidentielle.

La page `privacy.html` est une notice informative adaptée à la démonstration ; elle ne constitue pas encore la politique de confidentialité définitive du futur service.

## Publication
Le site est prévu pour GitHub Pages depuis la branche `main`, à la racine du dépôt.
