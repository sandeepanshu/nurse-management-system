import express from 'express';
import { getNurses, addNurse, updateNurse, deleteNurse } from '../controllers/nurseController.js';
const router = express.Router();

router.get('/getNurses', getNurses);
router.post('/addNurse', addNurse);
router.put('/:id', updateNurse);
router.delete('/:id', deleteNurse);

export default router;
