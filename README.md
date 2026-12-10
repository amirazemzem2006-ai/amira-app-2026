# BeforeYouBuy

Application web de démonstration — vérifier les promesses publicitaires avant d'acheter.

## Lancer le projet
Ouvrez `index.html` dans un navigateur. Aucun logiciel supplémentaire n'est nécessaire.

## Publier avec GitHub Pages
1. Créez un nouveau dépôt GitHub nommé `beforeyoubuy`.
2. Ajoutez les fichiers `index.html`, `style.css` et `script.js` (ou téléversez le contenu de ce dossier).
3. Dans le dépôt, ouvrez **Settings → Pages**.
4. Dans **Build and deployment**, choisissez **Deploy from a branch**.
5. Sélectionnez **main** et **/(root)**, puis cliquez sur **Save**.
6. Attendez quelques instants : GitHub affichera l'adresse publique du site dans la section Pages.

## Important — portée de cette version
Cette version est un MVP front-end : elle compare le texte de la publicité avec les informations officielles que l'utilisateur colle dans le formulaire. Elle ne récupère pas automatiquement les fiches produits et n'utilise pas encore un véritable modèle GPT/RAG. Pour une version RAG réelle, il faudra ajouter un backend sécurisé, une base documentaire de sources officielles et une connexion à un modèle IA. Ne placez jamais une clé API secrète dans le JavaScript public du site.

## Personnalisation
- Modifiez les textes dans `index.html`.
- Modifiez les couleurs et la mise en page dans `style.css`.
- Modifiez la logique de comparaison dans `script.js`.
