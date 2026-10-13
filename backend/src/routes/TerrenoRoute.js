import express from 'express';

import {createCreditTerreno, 
    getCreditTerreno, 
    getCreditTerrenoId, 
    putCreditTerreno, 
    deleteCreditTerreno
} from '../controllers/TerrenoController.js'

const router = express.Router();

router.post("/", createCreditTerreno);
router.get("/", getCreditTerreno);
router.get("/", getCreditTerrenoId);
router.put("/", putCreditTerreno);
router.delete("/", deleteCreditTerreno);

export default router;