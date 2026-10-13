import express from 'express';

import {createCreditLiquidez, 
    getCreditLiquidez, 
    getCreditLiquidezId, 
    putCreditLiquidez, 
    deleteCreditLiquidez
} from '../controllers/LiquidezController.js'

const router = express.Router();

router.post("/", createCreditLiquidez);
router.get("/", getCreditLiquidez);
router.get("/:id", getCreditLiquidezId);
router.put("/:id", putCreditLiquidez);
router.delete("/:id", deleteCreditLiquidez);

export default router;