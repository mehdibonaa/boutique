#  API REST Boutique - Projet de Groupe (Dev Backend)

API REST complète pour la gestion d'une boutique en ligne, réalisée en binôme avec **Node.js**, **Express**, **Prisma** et **PostgreSQL**.

---

##  Composition du groupe et répartition

| # | Ressource | Propriétaire | Endpoints prévus |
| :- | :--- | :--- | :--- |
| **1** | `Client` | Membre A *(حط سميتك هنا)* | `GET`, `POST`, `GET/:id`, `PATCH/:id`, `DELETE/:id` |
| **2** | `Categorie` | Membre A *(حط سميتك هنا)* | `GET`, `POST`, `GET/:id`, `PATCH/:id`, `DELETE/:id` |
| **3** | `Produit` | Membre A *(حط سميتك هنا)* | `GET`, `POST`, `GET/:id`, `PATCH/:id`, `DELETE/:id` |
| **4** | `Commande` | Membre B *(سمية صاحبك)* | `GET`, `POST`, `GET/:id`, `PATCH/:id`, `DELETE/:id` |
| **5** | `LigneCommande` | Membre B *(سمية صاحبك)* | `GET`, `POST`, `GET/:id`, `PATCH/:id`, `DELETE/:id` |
| **6** | `Avis` | Membre B *(سمية صاحبك)* | `GET`, `POST`, `GET/:id`, `PATCH/:id`, `DELETE/:id` |

> **Socle commun (réalisé ensemble) :** Initialisation du projet, architecture modulaire (`routes/`, `middlewares/`), configuration de `server.js`, schéma Prisma et gestion centralisée des erreurs (`400`, `404`, `500`).

---

##  Technologies utilisées

* **Runtime :** Node.js
* **Framework Web :** Express.js
* **ORM :** Prisma
* **Base de données :** PostgreSQL
* **Validation :** Zod

---

##  Installation et démarrage

### 1. Cloner le projet et installer les dépendances
```bash
git clone <lien-de-votre-depot-github>
cd boutique
npm install
```

### 2. Configurer les variables d'environnement
Créez un fichier `.env` à la racine du projet et ajoutez vos identifiants PostgreSQL :
```env
DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@localhost:5432/boutique_db?schema=public"
PORT=3000
```

### 3. Lancer les migrations Prisma et générer le client
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Démarrer le serveur
* **Mode développement (avec Nodemon) :**
  ```bash
  npm run dev
  ```
* **Mode production :**
  ```bash
  npm start
  ```
Le serveur démarre sur `http://localhost:3000`.

---

##  Liste des Endpoints

###  Clients (`/clients`)
* `GET /clients` — Récupérer la liste de tous les clients (`200`)
* `POST /clients` — Créer un nouveau client (`201` / `400`)
* `GET /clients/:id` — Récupérer un client par son ID (`200` / `404`)
* `PATCH /clients/:id` — Modifier un client (`200` / `400` / `404`)
* `DELETE /clients/:id` — Supprimer un client (`200` / `404`)

###  Catégories (`/categories`)
* `GET /categories` — Récupérer toutes les catégories (`200`)
* `POST /categories` — Créer une catégorie (`201` / `400`)
* `GET /categories/:id` — Récupérer une catégorie par son ID (`200` / `404`)
* `PATCH /categories/:id` — Modifier une catégorie (`200` / `400` / `404`)
* `DELETE /categories/:id` — Supprimer une catégorie (`200` / `404`)

### Produits (`/produits`)
* `GET /produits` — Récupérer tous les produits (`200`)
  * *Filtrage & Tri :* `GET /produits?categorieId=1&sort=prix`
* `POST /produits` — Ajouter un produit (`201` / `400`)
* `GET /produits/:id` — Récupérer un produit par son ID (`200` / `404`)
* `PATCH /produits/:id` — Modifier un produit (`200` / `400` / `404`)
* `DELETE /produits/:id` — Supprimer un produit (`200` / `404`)

###  Commandes (`/commandes`)
* `GET /commandes` — Récupérer toutes les commandes (`200`)
* `POST /commandes` — Créer une commande (`201` / `400`)
* `GET /commandes/:id` — Récupérer une commande par son ID (`200` / `404`)
* `PATCH /commandes/:id` — Modifier une commande (`200` / `400` / `404`)
* `DELETE /commandes/:id` — Supprimer une commande (`200` / `404`)

###  Lignes de commande (`/lignes`)
* `GET /lignes` — Récupérer toutes les lignes de commande (`200`)
* `POST /lignes` — Ajouter une ligne de commande (`201` / `400`)
* `GET /lignes/:id` — Récupérer une ligne par son ID (`200` / `404`)
* `PATCH /lignes/:id` — Modifier une ligne (`200` / `400` / `404`)
* `DELETE /lignes/:id` — Supprimer une ligne (`200` / `404`)

###  Avis (`/avis`)
* `GET /avis` — Récupérer tous les avis (`200`)
* `POST /avis` — Publier un avis (`201` / `400`)
* `GET /avis/:id` — Récupérer un avis par son ID (`200` / `404`)
* `PATCH /avis/:id` — Modifier un avis (`200` / `400` / `404`)
* `DELETE /avis/:id` — Supprimer un avis (`200` / `404`)
