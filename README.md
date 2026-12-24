# Réflexologie Dartois

Site du cabinet d'Ana Isabel Dartois : pages statiques (Astro) et blog modifiable en ligne (Sveltia CMS).

## Première mise en ligne

1. Dans le dépôt GitHub : **Settings > Pages > Source : GitHub Actions**.
2. Onglet **Actions > Mise en ligne > Run workflow**.
3. Le site s'affiche sur `https://wdubilly.github.io/reflexologie-dartois/`.

## Écrire un article

1. Ouvrir `https://wdubilly.github.io/reflexologie-dartois/admin/`.
2. Choisir **Sign In Using Access Token** et coller un jeton GitHub.
3. **Articles du blog > Nouveau**, écrire, décocher **Brouillon**, enregistrer.
4. L'article est en ligne après la reconstruction du site, en quelques minutes.

Créer le jeton : GitHub > Settings > Developer settings > Fine-grained tokens, limité à ce dépôt, permission **Contents : Read and write**. Ne jamais l'enregistrer dans le dépôt.

L'administration permet aussi de modifier les tarifs, la FAQ, les coordonnées, les horaires et les avis affichés. Les horaires des données structurées sont dans `src/layouts/Base.astro` : les changer en même temps.

## Travailler en local

Node 22 ou plus récent.

    npm install
    npm run dev

## Passer sur reflexologiedartois.fr

Tant que la variable `INDEXATION` n'existe pas, toutes les pages sont en `noindex` pour ne pas concurrencer le site actuel.

1. Remplacer le portrait, encore chargé depuis l'ancien site, dans **Contenus du site > Coordonnées** (ainsi que les photos à ajouter).
2. Rapatrier `/cgv/` et `/mediation-de-la-consommation/`, puis changer leurs liens dans `src/layouts/Base.astro`.
3. Faire relire les mentions légales et la politique de confidentialité.
4. Régler le domaine dans **Settings > Pages**, puis le DNS chez OVH.
5. Créer la variable `INDEXATION` = `true` dans **Settings > Secrets and variables > Actions > Variables**, relancer la mise en ligne.
6. Envoyer `sitemap-index.xml` dans Google Search Console.

Les adresses des pages de service sont identiques à celles du site actuel. À décider : `/cgu-cgv/`, `/parametres-de-cookies/` et `/memo-atelier-gestion-du-stress/`, non reprises ici.
