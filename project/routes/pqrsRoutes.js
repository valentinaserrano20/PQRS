import { Router } from 'express';
import { listPQRS } from '../controllers/pqrsController.js';

const pqrsRouter = Router();

pqrsRouter.get("/pqrs", listPQRS);

export default pqrsRouter;