// import db from '../config/db.js';
import {TerrenoModel} from '../models/index.js';

export const createCreditTerreno = async (req, res) => {
    try{
        const {
            costoTerreno,
            engancheTerreno,
            plazoTerreno,
            CreditoTerreno
        } = req.body;

        const [result] = await db.query(
            "INSERT INTO terreno_credito (costoTerreno, engancheTerreno, plazoTerreno, CreditoTerreno) VALUES (?, ?, ?, ?)", [costoTerreno,
            engancheTerreno,
            plazoTerreno,
            CreditoTerreno]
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


export const getCreditTerreno = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM terreno_credito ORDER BY id DESC");
        res.status(200).json(rows);
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al obtener todos los registros" });
    }

}

export const getCreditTerrenoId = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query ("SELECT * FROM terreno_credito WHERE id = ?", [id]);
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

export const putCreditTerreno = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            costoCasa,
            enganche,
            plazo,
            CreditoInicial
        } = req.body;
        
        const [result] = await db.query (
            "UPDATE terreno_credito SET costoCasa = ?, enganche = ?, plazo = ?, CreditoInicial = ? WHERE id = ?", [costoTerreno,
            engancheTerreno,
            plazoTerreno,
            CreditoTerreno, id]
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


export const deleteCreditTerreno = async (req, res) => {
    try {
        const { id } = req.params;
        
        const [result] = await db.query (
            "DELETE FROM terreno_credito WHERE id = ?", [id]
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
