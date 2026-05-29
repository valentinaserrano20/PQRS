import { Router } from 'express';
import { createPQRS, deletePQRS, listPQRS, listPQRSbyID, updatePQRS} from '../controllers/pqrsController.js';
const pqrsRouter = Router();

pqrsRouter.get("/pqrs", listPQRS);
pqrsRouter.get("/pqrs/:id", listPQRSbyID);
pqrsRouter.post("/pqrs", createPQRS);
pqrsRouter.put("/pqrs/:id", updatePQRS);
pqrsRouter.delete("/pqrs/:id", deletePQRS);


export default pqrsRouter;

