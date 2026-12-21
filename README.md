# DivPortal

DivPortal est une application de bureau de catalogue logiciel. Elle combine une interface React avec Electron et propose des écrans d’inscription, de connexion, de recommandations et de consultation des fiches de logiciels. Les données de compte et de catalogue sont fournies par une API locale distincte de ce dépôt.

> **État du projet :** le dépôt contient le client desktop et sa configuration de packaging Electron Forge. Le serveur API et le parcours de paiement ne sont pas inclus.

## Captures d’écran

Les captures de l’interface sont référencées dans `docs/images/`.

| Écran | Aperçu |
| --- | --- |
| Connexion | ![Écran de connexion DivPortal](docs/images/login.png) |
| Inscription | ![Écran d’inscription DivPortal](docs/images/register.png) |
| Accueil et catalogue | ![Catalogue de logiciels DivPortal](docs/images/catalogue.png) |
| Fiche d’un logiciel | ![Fiche détaillée d’un logiciel dans DivPortal](docs/images/Desc1.png)(docs/images/Desc2.png) |

## Fonctionnalités

- Interface de bureau avec barre de titre personnalisée : réduire, agrandir/restaurer et fermer la fenêtre.
- Inscription avec nom d’utilisateur, e-mail, mot de passe et acceptation des conditions.
- Connexion et reconnexion automatique facultative (« Remember me »).
- Catalogue chargé depuis l’API, regroupé en sections et parcouru horizontalement.
- Consultation d’une fiche avec description, note, nombre d’avis et galerie d’images.
- Navigation entre les vues de connexion, d’inscription et d’accueil.
- Déconnexion et suppression des identifiants mémorisés.

### Limites connues

- L’API n’est pas incluse. Sans le serveur accessible à l’adresse attendue, l’authentification et le chargement du catalogue ne peuvent pas aboutir.
- Les données de catalogue utilisées pour les cartes et les fiches doivent être fournies par cette API. L’accueil contient également des données d’exemple qui ne sont pas utilisées pour alimenter l’affichage actuel.
- Le bouton **GET** d’une carte charge sa fiche. Le bouton **GET** de la fiche détaillée n’a pas encore d’action associée ; aucun parcours de paiement n’est implémenté dans l’interface.
- Certaines valeurs affichées dans la maquette, comme le nom d’utilisateur de l’accueil, le titre de la fiche et l’image des cartes, sont actuellement statiques.
- Les dépendances Stripe sont présentes dans `package.json`, mais ne sont pas utilisées par le code de l’application.
- `npm run lint` est un script placeholder et aucun script de test n’est configuré.

## Technologies

- **Electron 29** et **Electron Forge 7** pour l’application desktop et son packaging.
- **React 18** pour l’interface, avec **React Router 6** en mode `HashRouter`.
- **Webpack** via le plugin Electron Forge.
- **CSS**, **React Bootstrap**, **Material UI**, **Framer Motion** et **React Icons** pour l’interface.
- **electron-store** pour conserver localement les identifiants lorsque l’utilisateur choisit de rester connecté.
- API HTTP JSON attendue sur `http://127.0.0.1:5000`.

## Prérequis

- Node.js et npm.
- Le dépôt de l’API DivPortal et ses dépendances, si vous souhaitez tester l’authentification et le catalogue.

Le dépôt contient `package-lock.json` et `yarn.lock`. Les commandes ci-dessous utilisent npm et le lockfile npm.

## Installation et démarrage

```bash
git clone <url-du-depot>
cd DivPortalFrontend
npm install
npm start
```

Avant de tester l’inscription, la connexion ou le catalogue, démarrez l’API sur `http://127.0.0.1:5000`. Cette adresse est définie directement dans `src/components/AuthContext/AuthContext.js` ; aucune variable d’environnement ne permet actuellement de la modifier.

## Utilisation

1. Au lancement, DivPortal ouvre l’écran de connexion.
2. Créez un compte depuis **Register**, ou connectez-vous avec un compte existant.
3. Activez **Remember me** pour demander à l’application de mémoriser les identifiants et de tenter une reconnexion au lancement suivant.
4. Depuis l’accueil, parcourez les sections du catalogue et sélectionnez **GET** sur une carte pour demander sa fiche à l’API.
5. Utilisez **Sign out** pour effacer les identifiants mémorisés et revenir à l’écran de connexion.

La validation côté client exige une adresse e-mail au format reconnu par l’expression régulière de l’application, un nom d’utilisateur d’au moins 5 caractères, un mot de passe d’au moins 7 caractères et l’acceptation des conditions à l’inscription. La validation définitive des comptes doit être assurée par le serveur.

## API attendue

Toutes les requêtes partent de `http://127.0.0.1:5000`. Les réponses d’authentification sont attendues en JSON.

| Méthode | Route | Corps envoyé | Réponse attendue par le client |
| --- | --- | --- | --- |
| `POST` | `/login` | `{ "email": "...", "password": "..." }` | `{ "token": "...", "CSRFToken": "..." }` en cas de succès, ou `{ "message": "..." }` en cas d’erreur. |
| `PUT` | `/register` | `{ "username": "...", "email": "...", "password": "..." }` | Les mêmes champs `token` et `CSRFToken` en cas de succès, ou un champ `message`. |
| `GET` | `/load` | Aucun | Une liste de catégories. Chaque élément doit contenir `data`, lui-même avec `Category` et `cards`. |
| `POST` | `/load` | Identifiant du logiciel sérialisé en JSON | Une fiche contenant notamment `description`, `moyenne`, `total` et `images` (images encodées en Base64). Une réponse d’erreur peut contenir `error`. |

Chaque carte du catalogue utilise notamment les champs `id`, `Name`, `Price`, `Stars` et `category`. Le client ne transmet actuellement pas le jeton reçu dans les requêtes de chargement du catalogue. Le format exact et les règles d’accès doivent donc être coordonnés avec l’implémentation du serveur.

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm start` | Lance l’application en mode développement avec Electron Forge. |
| `npm run package` | Assemble l’application pour la plateforme courante. |
| `npm run make` | Génère les artefacts de distribution configurés pour la plateforme courante. |
| `npm run publish` | Lance la commande de publication Electron Forge ; nécessite une configuration de publication appropriée. |
| `npm run lint` | Affiche un message indiquant qu’aucun linter n’est configuré. |

Les makers déclarés sont Squirrel pour Windows, ZIP pour macOS, DEB et RPM pour Linux. Les formats disponibles dépendent de la plateforme de build et de la configuration de l’environnement. Aucun processus de signature ou de publication n’est défini dans ce dépôt.

## Organisation du dépôt

```text
.
├── assets/                         # Logo et images utilisés dans l’interface
├── src/
│   ├── components/
│   │   ├── AuthContext/            # État d’authentification et appels API
│   │   ├── SoftwareCard/           # Carte de catalogue
│   │   ├── SoftwarePage/           # Fiche détaillée d’un logiciel
│   │   └── SoftwareSection/        # Section horizontale de cartes
│   ├── Screens/
│   │   ├── Home/                   # Accueil et navigation du catalogue
│   │   ├── Login/                  # Connexion
│   │   └── Register/               # Inscription
│   ├── index.css                   # Styles globaux et barre de titre
│   ├── index.html                 # Document HTML du renderer
│   ├── index.jsx                  # Routes et composition React
│   ├── main.js                    # Processus principal Electron et IPC
│   ├── preload.js                 # Script preload Electron
│   └── renderer.js                # Entrée du renderer Webpack
├── forge.config.js                 # Makers, plugins et paramètres Electron Forge
├── webpack.main.config.js
├── webpack.renderer.config.js
└── webpack.rules.js
```

Les routes de l’interface sont `/` pour la connexion, `/register` pour l’inscription et `/home` pour l’accueil. Elles sont gérées par `HashRouter`, adapté au rendu de l’application Electron.

## Données locales et sécurité

Lorsque l’option **Remember me** est activée, l’application enregistre l’e-mail et le mot de passe dans `electron-store` et les relit au démarrage pour tenter une connexion automatique. Le stockage n’est pas configuré ici avec un mécanisme de chiffrement applicatif. De plus, la configuration Electron actuelle active `nodeIntegration`, désactive `contextIsolation` et ouvre les DevTools au démarrage.

Ces choix conviennent à un état de développement, mais doivent être revus avant toute distribution à des utilisateurs : privilégier une API preload minimale, réactiver l’isolation du contexte, éviter de conserver des mots de passe en clair et supprimer les journaux contenant des identifiants. Le serveur local doit également être considéré comme un composant de confiance distinct.

## Licence et droits d’auteur

Le code de ce projet est proposé sous la licence **[PolyForm Noncommercial 1.0.0](LICENSE)**. Elle autorise les usages non commerciaux prévus par ses conditions et n’accorde pas de droit d’usage commercial. Toute copie ou redistribution doit conserver la licence et l’avis `Required Notice` du fichier `LICENSE`.

La licence accorde certains droits d’utilisation ; elle ne transfère pas la titularité des droits d’auteur. L’avis de droit d’auteur identifie DivYT comme titulaire revendiqué pour ce projet. Les contributions de tiers peuvent toutefois être soumises aux droits de leurs auteurs, sauf accord séparé qui en dispose autrement. Les bibliothèques et ressources tierces restent soumises à leurs propres licences.
