import express from 'express';

import {createCreditHipoteca, 
    getCreditHipoteca, 
    getCreditHipotecaId, 
    putCreditHipoteca, 
    deleteCreditHipoteca
} from '../controllers/HipotecaContoller.js'

const router = express.Router();

router.post("/", createCreditHipoteca);
router.get("/", getCreditHipoteca);
router.get("/:id", getCreditHipotecaId);
router.put("/:id", putCreditHipoteca);
router.delete("/:id", deleteCreditHipoteca);

export default router;