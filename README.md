# Sauvetage à Ikeo

Un escape game caché dans un faux site de vente de meubles. Ikeo a fait faillite et Koko, sa mascotte, est resté coincé à l'intérieur : au joueur de fouiller le site pour l'aider à sortir.

![Koko devant la porte de sortie](docs/koko.jpg)

Projet de fin de formation [Le Wagon](https://www.lewagon.com), réalisé en équipe en juin 2023, sans IA.

## Le jeu

Le site ressemble à une boutique ordinaire, avec ses pièces, ses articles, sa recherche et son panier. Chaque élément peut pourtant cacher un indice. La partie compte six étapes, et la progression est enregistrée dans le compte du joueur.

<details>
<summary>Solution (spoilers)</summary>

1. Dans le salon, ajouter la lampe LAMPKÜS au panier pour rallumer la lumière.
2. Dans la chambre enfants, retourner cinq cartes. Leurs lettres forment le mot « wagon », à taper dans la recherche pour trouver la pièce secrète et le sac à dos.
3. Dans l'entrée, ouvrir le tiroir de la console BRUSALII et prendre la clé de la cave.
4. Dans la cave, retrouver l'adresse de livraison cachée sous la poussière du cadre.
5. Prendre la loupe, puis retourner le logo Ikeo pour trouver la carte bancaire.
6. Payer, et libérer Koko.

</details>

## Technique

- Ruby 3.4, Rails 8.1, PostgreSQL (Ruby 3.1 et Rails 7.0 à l'origine)
- Hotwire (Turbo et Stimulus) : un contrôleur Stimulus par étape du jeu
- Devise pour les comptes, Active Storage et Cloudinary pour les photos
- Sass et Bootstrap, avec un habillage dessiné à la main

## Lancer le projet

Il faut Ruby 3.4.13, PostgreSQL et un compte Cloudinary. Dans un fichier `.env` à la racine :

```
CLOUDINARY_URL=cloudinary://...
```

Puis :

```bash
bundle install
bin/rails db:create db:migrate db:seed
bin/rails server
```

`db:seed` vide la base avant de la remplir, et envoie les photos des articles sur le compte Cloudinary configuré.

## L'équipe

- Jerry Buck ([dépôt d'origine](https://github.com/JerryPhilippe/ikeo))
- Emmanuelle Giffard
- Evans Hulot
- Manon Roussel

L'historique Git conserve les commits de chaque personne.

## Retouches ultérieures

Le tag [`v1-bootcamp-2023`](https://github.com/Leeloom/ikeo/tree/v1-bootcamp-2023) correspond au projet tel que l'équipe l'a livré. Les corrections suivantes ont été faites après coup, avec l'aide de Claude Code :

- la page d'un article ne plante plus pour un visiteur non connecté ;
- le changement d'étape attend que la progression soit enregistrée ;
- l'animation finale pèse 0,3 Mo au lieu de 17 ;
- les images Cloudinary sont chargées en HTTPS ;
- quelques erreurs HTML et JavaScript sont corrigées ;
- Ruby, Rails et les gems sont à jour.

Ikeo est une parodie réalisée dans un cadre pédagogique, sans lien avec IKEA.
