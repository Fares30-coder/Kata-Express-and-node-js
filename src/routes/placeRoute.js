import { Router } from 'express';
import { getAllPlaces, getPlaceById, createPlace, updatePlace, deletePlace } from '../Controllers/PlaceController.js';

const router = Router();

router.get('/',       getAllPlaces);
router.get('/:id',    getPlaceById);
router.post('/',      createPlace);
router.put('/:id',    updatePlace);
router.delete('/:id', deletePlace);

export default router;