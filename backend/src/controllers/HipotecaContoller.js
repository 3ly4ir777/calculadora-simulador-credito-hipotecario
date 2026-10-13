// import db from '../config/db.js';
import {HipotecaModel} from '../models/index.js';

export const createCreditHipoteca = async (req, res) => {
    try{
        const {
            debeCredito,
            valeCasa,
            plazoHipoteca
        } = req.body;

        const [result] = await db.query(
            "INSERT INTO hipoteca_credito (debeCredito, valeCasa,plazoHipoteca) VALUES (?, ?, ?)", [debeCredito, valeCasa, plazoHipoteca]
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


export const getCreditHipoteca = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM casa_credito ORDER BY id DESC");
        res.status(200).json(rows);
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al obtener todos los registros" });
    }

}

export const getCreditHipotecaId = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query ("SELECT * FROM casa_credito WHERE id = ?", [id]);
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

export const putCreditHipoteca = async (req, res) => {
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


export const deleteCreditHipoteca = async (req, res) => {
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
