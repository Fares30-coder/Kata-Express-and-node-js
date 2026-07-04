import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';

const MONGO_URI = 'mongodb://localhost:27017/kata-test';

let token;

beforeAll(async () => {
  await mongoose.connect(MONGO_URI);
  const res = await request(app)
    .post('/auth/login')
    .send({ username: 'admin', password: 'admin' });
  token = res.body.token;
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
});

const auth = () => ({ Authorization: `Bearer ${token}` });

const mockUser = {
  first_name: 'Alice',
  last_name: 'Dupont',
  age: 30,
  phone_number: '0601010101',
  address: '10 rue des Fleurs',
};

const mockPlace = {
  name: 'Zone A',
  address: '1 rue de la Paix',
  phone_number: '0101010101',
  required_pass_level: 1,
  required_age_level: 18,
};

const mockPass = { level: 3 };

describe('Auth', () => {
  it('POST /auth/login → retourne un token', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'admin', password: 'admin' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('POST /auth/login → 401 si mauvais credentials', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ username: 'wrong', password: 'wrong' });
    expect(res.status).toBe(401);
  });

  it('GET /users → 401 sans token', async () => {
    const res = await request(app).get('/users');
    expect(res.status).toBe(401);
  });
});

describe('Users CRUD', () => {
  it('POST /users → crée un user', async () => {
    const res = await request(app).post('/users').set(auth()).send(mockUser);
    expect(res.status).toBe(201);
    expect(res.body.first_name).toBe('Alice');
    expect(res.body.last_name).toBe('Dupont');
    expect(res.body.age).toBe(30);
  });

  it('GET /users → retourne la liste', async () => {
    await request(app).post('/users').set(auth()).send(mockUser);
    const res = await request(app).get('/users').set(auth());
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });

  it('GET /users/:id → retourne un user', async () => {
    const created = await request(app).post('/users').set(auth()).send(mockUser);
    const res = await request(app).get(`/users/${created.body._id}`).set(auth());
    expect(res.status).toBe(200);
    expect(res.body.first_name).toBe('Alice');
  });

  it('GET /users/:id → 404 si inexistant', async () => {
    const res = await request(app).get('/users/000000000000000000000000').set(auth());
    expect(res.status).toBe(404);
  });

  it('PUT /users/:id → met à jour un user', async () => {
    const created = await request(app).post('/users').set(auth()).send(mockUser);
    const res = await request(app)
      .put(`/users/${created.body._id}`)
      .set(auth())
      .send({ age: 35 });
    expect(res.status).toBe(200);
    expect(res.body.age).toBe(35);
  });

  it('DELETE /users/:id → supprime un user', async () => {
    const created = await request(app).post('/users').set(auth()).send(mockUser);
    const res = await request(app).delete(`/users/${created.body._id}`).set(auth());
    expect(res.status).toBe(200);
  });
});

describe('Access routes', () => {
  it('GET /users/:id/places/:placeId/access → accès autorisé', async () => {
    const place = await request(app).post('/places').set(auth()).send(mockPlace);
    const pass = await request(app).post('/passes').set(auth()).send({
      ...mockPass,
      places: [place.body._id],
    });
    const user = await request(app).post('/users').set(auth()).send({
      ...mockUser,
      pass_id: pass.body._id,
    });

    const res = await request(app)
      .get(`/users/${user.body._id}/places/${place.body._id}/access`)
      .set(auth());
    expect(res.status).toBe(200);
    expect(res.body.access).toBe(true);
  });

  it('GET /users/:id/places/:placeId/access → refusé âge insuffisant', async () => {
    const place = await request(app).post('/places').set(auth()).send({
      ...mockPlace,
      required_age_level: 25,
    });
    const pass = await request(app).post('/passes').set(auth()).send({
      ...mockPass,
      places: [place.body._id],
    });
    const user = await request(app).post('/users').set(auth()).send({
      ...mockUser,
      age: 15,
      pass_id: pass.body._id,
    });

    const res = await request(app)
      .get(`/users/${user.body._id}/places/${place.body._id}/access`)
      .set(auth());
    expect(res.status).toBe(403);
    expect(res.body.access).toBe(false);
  });

  it('GET /users/:id/places → retourne les places accessibles', async () => {
    const place = await request(app).post('/places').set(auth()).send(mockPlace);
    const pass = await request(app).post('/passes').set(auth()).send({
      ...mockPass,
      places: [place.body._id],
    });
    const user = await request(app).post('/users').set(auth()).send({
      ...mockUser,
      pass_id: pass.body._id,
    });

    const res = await request(app).get(`/users/${user.body._id}/places`).set(auth());
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].name).toBe('Zone A');
  });
});