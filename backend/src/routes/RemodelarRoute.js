import express from 'express';

import {createCreditRemodelar, 
    getCreditRemodelar, 
    getCreditRemodelarId, 
    putCreditRemodelar, 
    deleteCreditRemodelar
} from '../controllers/RemodelarController.js'

const router = express.Router();

router.post("/", createCreditRemodelar);
router.get("/", getCreditRemodelar);
router.get("/", getCreditRemodelarId);
router.put("/", putCreditRemodelar);
router.delete("/", deleteCreditRemodelar);

export default router;