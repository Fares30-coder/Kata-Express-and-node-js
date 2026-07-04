import { generateToken } from '../middlewares/auth.js';

export const login = (req, res) => {
  const { username, password } = req.body;

  // Credentials simplifiés pour le kata
  if (username !== 'admin' || password !== 'admin') {
    return res.status(401).json({ message: 'Identifiants invalides' });
  }

  const token = generateToken({ username });
  res.status(200).json({ token });
};