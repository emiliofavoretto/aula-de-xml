import express from 'express';
import * as controller from '../controllers/xmlController.js';

const router = express.Router();

router.post('/xml', controller.criar);
router.get('/xml', controller.buscarTodos);
router.get('/xml/:id', controller.buscarPorId);
router.put('/xml/:id', controller.atualizar);
router.delete('/xml/:id', controller.deletar);

export default router;
