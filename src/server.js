import mongoose from 'mongoose';
import app from './app.js';
import { loadSeedData } from './seed.js';

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/kata';

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connecté');
    await loadSeedData();
    app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
  })
  .catch((err) => {
    console.error('Erreur MongoDB :', err);
    process.exit(1);
  });