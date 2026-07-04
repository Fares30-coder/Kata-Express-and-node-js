# Kata Node API — Fares Haouari

## Description

API REST Node.js/Express gérant des **Pass** donnant accès à des **Users** à des **zones protégées** (Places).

---

## Stack Technique

- **Runtime** : Node.js v20 (ES Modules)
- **Framework** : Express
- **Base de données** : MongoDB + Mongoose
- **Auth** : JSON Web Token (jsonwebtoken)
- **Tests** : Jest + Supertest
- **Documentation** : Swagger UI (swagger-ui-express)
- **Containerisation** : Docker + Docker Compose

---

## Lancer le projet

### Prérequis
- Docker + Docker Compose installés

### Démarrage
```bash
docker-compose up --build
```

L'API est accessible sur `http://localhost:3000`
La documentation Swagger est accessible sur `http://localhost:3000/api-docs`

---

## Authentification

Toutes les routes (sauf `/auth/login` et `/api-docs`) sont protégées par un token JWT.

### Obtenir un token
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'
```

### Utiliser le token
```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer TON_TOKEN"
```

---

## Modèles

### User
| Champ | Type | Requis |
|---|---|---|
| first_name | String | ✅ |
| last_name | String | ✅ |
| age | Number | ✅ |
| phone_number | String | ❌ |
| address | String | ❌ |
| pass_id | ObjectId (ref: Pass) | ❌ |

### Pass
| Champ | Type | Requis |
|---|---|---|
| level | Number (1-5) | ✅ |
| places | [ObjectId] (ref: Place) | ❌ |

### Place
| Champ | Type | Requis |
|---|---|---|
| name | String | ✅ |
| address | String | ❌ |
| phone_number | String | ❌ |
| required_pass_level | Number (1-5) | ✅ |
| required_age_level | Number | ✅ |

---

## Routes

### Auth
| Méthode | Route | Description | Auth |
|---|---|---|---|
| POST | `/auth/login` | Génère un token JWT | ❌ |

### Users
| Méthode | Route | Description | Auth |
|---|---|---|---|
| GET | `/users` | Liste tous les users | ✅ |
| GET | `/users/:id` | Récupère un user | ✅ |
| POST | `/users` | Crée un user | ✅ |
| PUT | `/users/:id` | Met à jour un user | ✅ |
| DELETE | `/users/:id` | Supprime un user | ✅ |

### Places
| Méthode | Route | Description | Auth |
|---|---|---|---|
| GET | `/places` | Liste toutes les places | ✅ |
| GET | `/places/:id` | Récupère une place | ✅ |
| POST | `/places` | Crée une place | ✅ |
| PUT | `/places/:id` | Met à jour une place | ✅ |
| DELETE | `/places/:id` | Supprime une place | ✅ |

### Passes
| Méthode | Route | Description | Auth |
|---|---|---|---|
| GET | `/passes` | Liste tous les passes | ✅ |
| GET | `/passes/:id` | Récupère un pass | ✅ |
| POST | `/passes` | Crée un pass | ✅ |
| PUT | `/passes/:id` | Met à jour un pass | ✅ |
| DELETE | `/passes/:id` | Supprime un pass | ✅ |

### Accès (logique métier)
| Méthode | Route | Description | Auth |
|---|---|---|---|
| GET | `/users/:id/places/:placeId/access` | Vérifie si un user a accès à une place | ✅ |
| GET | `/users/:id/places` | Liste les places accessibles par un user | ✅ |

---

## Logique d'accès

Un User a accès à une Place si :
- Son `age >= place.required_age_level`
- Son Pass a un `level >= place.required_pass_level`
- La Place est dans la liste des places du Pass

---

## Tests
```bash
npm test
```

12 tests couvrant :
- Authentification (token valide, invalide, manquant)
- CRUD Users
- Routes métier (access check, places accessibles)

---

## Améliorations implémentées

### 🔐 Sécurité — Auth JWT
- Endpoint `POST /auth/login` pour générer un token d'accès
- Toutes les routes protégées derrière un middleware JWT
- Retour `401` si token manquant ou invalide

### 🧪 Tests — Jest + Supertest
- Couverture des routes CRUD Users
- Couverture des routes métier
- Tests d'authentification
- Base de données de test isolée (`kata-test`)
- Lancement via `npm test`

### 📖 Documentation — Swagger UI
- Spécification OpenAPI 3.0 de toutes les routes
- Interface interactive accessible sur `/api-docs`
- Authentification JWT intégrée via bouton Authorize 🔐

### 🐳 Containerisation — Docker
- `Dockerfile` pour l'image Node.js
- `docker-compose.yml` orchestrant l'API + MongoDB
- Seed automatique des données au premier démarrage
- Lancement en une commande : `docker-compose up --build`

---

## Structure du projet
```
src/
├── Controllers/
│   ├── UserController.js
│   ├── PlaceController.js
│   ├── PassController.js
│   ├── accessController.js
│   └── authController.js
├── middlewares/
│   └── auth.js
├── models/
│   ├── User.js
│   ├── Place.js
│   └── Pass.js
├── routes/
│   ├── userRoute.js
│   ├── placeRoute.js
│   ├── passRoute.js
│   ├── accessRoute.js
│   └── authRoute.js
├── tests/
│   └── user.test.js
├── app.js
├── server.js
├── seed.js
└── swagger.js
```

---

## Codes de retour implémentés

| Code | Description |
|---|---|
| 200 | Succès |
| 201 | Ressource créée |
| 400 | Requête invalide |
| 401 | Non authentifié |
| 403 | Accès refusé |
| 404 | Ressource non trouvée |
| 500 | Erreur serveur |