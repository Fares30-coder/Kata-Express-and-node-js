export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Kata Node API',
    version: '1.0.0',
    description: 'API de gestion de Pass donnant accès à des zones protégées',
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      UserInput: {
        type: 'object',
        required: ['first_name', 'last_name', 'age'],
        properties: {
          first_name:   { type: 'string', example: 'Alice' },
          last_name:    { type: 'string', example: 'Dupont' },
          age:          { type: 'integer', example: 30 },
          phone_number: { type: 'string', example: '0601010101' },
          address:      { type: 'string', example: '10 rue des Fleurs' },
          pass_id:      { type: 'string', example: '507f1f77bcf86cd799439011' },
        },
      },
      PlaceInput: {
        type: 'object',
        required: ['name', 'required_pass_level', 'required_age_level'],
        properties: {
          name:                { type: 'string', example: 'Zone A' },
          address:             { type: 'string', example: '1 rue de la Paix' },
          phone_number:        { type: 'string', example: '0101010101' },
          required_pass_level: { type: 'integer', minimum: 1, maximum: 5, example: 3 },
          required_age_level:  { type: 'integer', example: 18 },
        },
      },
      PassInput: {
        type: 'object',
        required: ['level'],
        properties: {
          level:  { type: 'integer', minimum: 1, maximum: 5, example: 3 },
          places: { type: 'array', items: { type: 'string' } },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/auth/login': {
      post: {
        summary: 'Génère un token JWT',
        tags: ['Auth'],
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['username', 'password'],
                properties: {
                  username: { type: 'string', example: 'admin' },
                  password: { type: 'string', example: 'admin' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Token généré' },
          401: { description: 'Identifiants invalides' },
        },
      },
    },
    '/users': {
      get: {
        summary: 'Récupère tous les users',
        tags: ['Users'],
        responses: { 200: { description: 'Liste des users' } },
      },
      post: {
        summary: 'Crée un user',
        tags: ['Users'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserInput' },
            },
          },
        },
        responses: {
          201: { description: 'User créé' },
          400: { description: 'Requête invalide' },
        },
      },
    },
    '/users/{id}': {
      get: {
        summary: 'Récupère un user par ID',
        tags: ['Users'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'User trouvé' },
          404: { description: 'User non trouvé' },
        },
      },
      put: {
        summary: 'Met à jour un user',
        tags: ['Users'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserInput' },
            },
          },
        },
        responses: {
          200: { description: 'User mis à jour' },
          404: { description: 'User non trouvé' },
        },
      },
      delete: {
        summary: 'Supprime un user',
        tags: ['Users'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'User supprimé' },
          404: { description: 'User non trouvé' },
        },
      },
    },
    '/users/{id}/places': {
      get: {
        summary: 'Liste des places accessibles par un user',
        tags: ['Access'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Liste des places accessibles' },
          404: { description: 'User non trouvé' },
        },
      },
    },
    '/users/{id}/places/{placeId}/access': {
      get: {
        summary: 'Vérifie si un user a accès à une place',
        tags: ['Access'],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'placeId', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'Accès autorisé' },
          403: { description: 'Accès refusé' },
          404: { description: 'User ou Place non trouvé' },
        },
      },
    },
    '/places': {
      get: {
        summary: 'Récupère toutes les places',
        tags: ['Places'],
        responses: { 200: { description: 'Liste des places' } },
      },
      post: {
        summary: 'Crée une place',
        tags: ['Places'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PlaceInput' },
            },
          },
        },
        responses: {
          201: { description: 'Place créée' },
          400: { description: 'Requête invalide' },
        },
      },
    },
    '/places/{id}': {
      get: {
        summary: 'Récupère une place par ID',
        tags: ['Places'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Place trouvée' },
          404: { description: 'Place non trouvée' },
        },
      },
      put: {
        summary: 'Met à jour une place',
        tags: ['Places'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PlaceInput' },
            },
          },
        },
        responses: {
          200: { description: 'Place mise à jour' },
          404: { description: 'Place non trouvée' },
        },
      },
      delete: {
        summary: 'Supprime une place',
        tags: ['Places'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Place supprimée' },
          404: { description: 'Place non trouvée' },
        },
      },
    },
    '/passes': {
      get: {
        summary: 'Récupère tous les passes',
        tags: ['Passes'],
        responses: { 200: { description: 'Liste des passes' } },
      },
      post: {
        summary: 'Crée un pass',
        tags: ['Passes'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PassInput' },
            },
          },
        },
        responses: {
          201: { description: 'Pass créé' },
          400: { description: 'Requête invalide' },
        },
      },
    },
    '/passes/{id}': {
      get: {
        summary: 'Récupère un pass par ID',
        tags: ['Passes'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Pass trouvé' },
          404: { description: 'Pass non trouvé' },
        },
      },
      put: {
        summary: 'Met à jour un pass',
        tags: ['Passes'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PassInput' },
            },
          },
        },
        responses: {
          200: { description: 'Pass mis à jour' },
          404: { description: 'Pass non trouvé' },
        },
      },
      delete: {
        summary: 'Supprime un pass',
        tags: ['Passes'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Pass supprimé' },
          404: { description: 'Pass non trouvé' },
        },
      },
    },
  },
};