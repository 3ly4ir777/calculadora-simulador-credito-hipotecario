// import db from '../config/db.js';
import {LiquidezModel} from '../models/index.js';

export const createCreditLiquidez = async (req, res) => {
    try{
        const {
            dineroCredito,
            valeCasaLiquidez,
            plazo
        } = req.body;

        const [result] = await db.query(
            "INSERT INTO liquidez_credito (dineroCredito, valeCasaLiquidez, plazo ) VALUES (?, ?, ?)", [dineroCredito, valeCasaLiquidez, plazo ]
        );

        res.status(201).json({ 
            message: "Datos guardados correctamente",
            id: result.insertId

        });
    } catch(error){
        console.error(error);
        res.status(500).json({ message: "Error al guardar los datos" });
    }
}


export const getCreditLiquidez = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM liquidez_credito ORDER BY id DESC");
        res.status(200).json(rows);
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al obtener todos los registros" });
    }

}

export const getCreditLiquidezId = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query ("SELECT * FROM liquidez_credito WHERE id = ?", [id]);
        if (rows.length === 0){
            return res.status(404).json({ message: "Registro no encontrado" });  
        }
        res.status(200).json (rows[0]);
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al obtener el registro" });
    }

}

export const putCreditLiquidez = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            costoCasa,
            enganche,
            plazo,
            CreditoInicial
        } = req.body;
        
        const [result] = await db.query (
            "UPDATE casa_credito SET costoCasa = ?, enganche = ?, plazo = ?, CreditoInicial = ? WHERE id = ?", [costoCasa, enganche, plazo, CreditoInicial, id]
        );

        if (result.affectedRows === 0){
            return res.status(404).json({ message: "Registro no encontrado" });  
        }
        res.status(200).json ({ message: "Registro actualizado correctamente" });
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al actualizar los datos" });
    }

}


export const deleteCreditLiquidez = async (req, res) => {
    try {
        const { id } = req.params;
        
        const [result] = await db.query (
            "DELETE FROM casa_credito WHERE id = ?", [id]
        );

        if (result.affectedRows === 0){
            return res.status(404).json({ message: "Registro no encontrado" });  
        }
        res.status(200).json ({ message: "Registro eliminado correctamente" });
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al eliminar el registro" });
    }

}
