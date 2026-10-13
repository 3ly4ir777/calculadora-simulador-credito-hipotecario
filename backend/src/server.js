import express from 'express';
import cors from "cors";
import sequelize from './config/db.js';

import "./models/index.js";

import CasaRoute from './routes/CasaRoute.js'
import HipotecaRoute from './routes/HipotecaRoute.js'
import LiquidezRoute from './routes/LiquidezRoute.js'
import RemodelarRoute from './routes/RemodelarRoute.js'
import TerrenoRoute from './routes/TerrenoRoute.js'

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use(CasaRoute);
app.use(HipotecaRoute);
app.use(LiquidezRoute);
app.use(RemodelarRoute);
app.use(TerrenoRoute);

const PORT = process.env.PORT || 3000;

const startserver = async ( ) => {
  try {
    await sequelize.authenticate();
    console.log("Conexion exitosa");

    await sequelize.sync({ alter: true });
      console.log("Modelos creados");
    app.listen(PORT, () => {
      console.log(`Server running on port 3000`);
    });
    
  } catch (error) {
    console.error("Error de conexion a la base de datos:", error);
     process.exit(1);
  }
};

startserver();
