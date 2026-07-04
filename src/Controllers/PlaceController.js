import Place from '../models/Place.js';

export const getAllPlaces = async (req, res) => {
  try {
    const places = await Place.find();
    res.status(200).json(places);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place non trouvée' });
    res.status(200).json(place);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createPlace = async (req, res) => {
  try {
    const place = new Place(req.body);
    const saved = await place.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updatePlace = async (req, res) => {
  try {
    const place = await Place.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!place) return res.status(404).json({ message: 'Place non trouvée' });
    res.status(200).json(place);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deletePlace = async (req, res) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place non trouvée' });
    res.status(200).json({ message: 'Place supprimée' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};