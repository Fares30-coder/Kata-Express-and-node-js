import Pass from '../models/Pass.js';

export const getAllPasses = async (req, res) => {
  try {
    const passes = await Pass.find().populate('places');
    res.status(200).json(passes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPassById = async (req, res) => {
  try {
    const pass = await Pass.findById(req.params.id).populate('places');
    if (!pass) return res.status(404).json({ message: 'Pass non trouvé' });
    res.status(200).json(pass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createPass = async (req, res) => {
  try {
    const pass = new Pass(req.body);
    const saved = await pass.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updatePass = async (req, res) => {
  try {
    const pass = await Pass.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pass) return res.status(404).json({ message: 'Pass non trouvé' });
    res.status(200).json(pass);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deletePass = async (req, res) => {
  try {
    const pass = await Pass.findByIdAndDelete(req.params.id);
    if (!pass) return res.status(404).json({ message: 'Pass non trouvé' });
    res.status(200).json({ message: 'Pass supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};