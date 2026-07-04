import { Router } from 'express';
import { checkAccess, getAccessiblePlaces } from '../Controllers/accessController.js';

const router = Router();

router.get('/:id/places/:placeId/access', checkAccess);
router.get('/:id/places', getAccessiblePlaces);

export default router;