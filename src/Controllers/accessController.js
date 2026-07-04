import User from '../models/User.js';
import Pass from '../models/Pass.js';
import Place from '../models/Place.js';

export const checkAccess = async (req, res) => {
  try {
    const { id, placeId } = req.params;

    const user = await User.findById(id).populate('pass_id');
    if (!user) return res.status(404).json({ message: 'User non trouvé' });

    const place = await Place.findById(placeId);
    if (!place) return res.status(404).json({ message: 'Place non trouvée' });

    // Vérifie l'âge
    if (user.age < place.required_age_level) {
      return res.status(403).json({ access: false, reason: 'Âge insuffisant' });
    }

    // Vérifie si le user a un pass avec un niveau suffisant pour cette place
    const pass = user.pass_id;
    if (!pass || pass.level < place.required_pass_level || !pass.places.includes(placeId)) {
      return res.status(403).json({ access: false, reason: 'Niveau de Pass insuffisant' });
    }

    return res.status(200).json({ access: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAccessiblePlaces = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).populate({
      path: 'pass_id',
      populate: { path: 'places' },
    });

    if (!user) return res.status(404).json({ message: 'User non trouvé' });

    if (!user.pass_id) return res.status(200).json([]);

    const pass = user.pass_id;
    const accessiblePlaces = pass.places.filter(
      (place) =>
        user.age >= place.required_age_level &&
        pass.level >= place.required_pass_level
    );

    res.status(200).json(accessiblePlaces);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};