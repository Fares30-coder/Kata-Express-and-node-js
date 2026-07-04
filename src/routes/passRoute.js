import { Router } from 'express';
import { getAllPasses, getPassById, createPass, updatePass, deletePass } from '../Controllers/PassController.js';

const router = Router();

router.get('/',       getAllPasses);
router.get('/:id',    getPassById);
router.post('/',      createPass);
router.put('/:id',    updatePass);
router.delete('/:id', deletePass);

export default router;