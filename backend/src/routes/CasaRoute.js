import express from 'express';

import {createCreditCasa, 
    getCreditCasa, 
    getCreditCasaId, 
    putCreditCasa, 
    deleteCreditCasa
} from '../controllers/CasaController.js'

const router = express.Router();

router.post("/", createCreditCasa);
router.get("/", getCreditCasa);
router.get("/:id", getCreditCasaId);
router.put("/:id", putCreditCasa);
router.delete("/:id", deleteCreditCasa);

export default router;