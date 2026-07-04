import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';
import Place from './models/Place.js';
import Pass from './models/Pass.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function loadSeedData() {
  const userCount = await User.countDocuments();
  if (userCount > 0) return;

  console.log('🌱 Chargement des données initiales...');

  const raw = readFileSync(join(__dirname, '../data.json'), 'utf-8');
  const data = JSON.parse(raw);

  const places = await Place.insertMany(data.places);

  const passes = await Pass.insertMany(
    data.passes.map((p) => ({
      level: p.level,
      places: p.placeIndexes.map((i) => places[i]._id),
    }))
  );

  await User.insertMany(
    data.users.map((u) => ({
      first_name: u.first_name,
      last_name: u.last_name,
      age: u.age,
      phone_number: u.phone_number,
      address: u.address,
      pass_id: passes[u.passIndex]._id,
    }))
  );

  console.log('Seed terminé');
}