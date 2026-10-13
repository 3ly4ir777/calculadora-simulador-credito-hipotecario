// import sequelize from '../config/db.js';
import { CasaModel } from '../models/index.js';

export const createCreditCasa = async (req, res) => {
    try{
        const {
            costoCasa,
            enganche,
            plazo,
            CreditoInicial
        } = req.body;

        // const [result] = await db.query(
        //     "INSERT INTO casa_credito (costoCasa, enganche, plazo, CreditoInicial) VALUES (?, ?, ?, ?)", [costoCasa, enganche, plazo, CreditoInicial]
        // );

        const nuevo = await CasaModel.create({
            costoCasa,
            enganche,
            plazo,
            CreditoInicial
        });

        res.status(201).json({ 
            message: "Datos guardados correctamente",
            // id: result.insertId
            id: nuevo.id,
            data: nuevo
            
        });
    } catch(error){
        console.error(error);
        res.status(500).json({ message: "Error al guardar los datos" });
    }
}


export const getCreditCasa = async (req, res) => {
    try {
        // const [rows] = await db.query("SELECT * FROM casa_credito ORDER BY id DESC");
        const registros = await CasaModel.findAll( { 
            order: [['id', 'DESC']] 
        } );
        res.status(200).json(rows);

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al obtener todos los registros" });
    }

}

export const getCreditCasaId = async (req, res) => {
    try {
        const { id } = req.params;
        // const [rows] = await db.query ("SELECT * FROM casa_credito WHERE id = ?", [id]);
        const registro = await CasaModel.findByPk(id);
        // if (rows.length === 0){
        if (!registro){
            return res.status(404).json({ message: "Registro no encontrado" });  
        }
        res.status(200).json (registro);
        // res.status(200).json (rows[0]);
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al obtener el registro" });
    }

}

export const putCreditCasa = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            costoCasa,
            enganche,
            plazo,
            CreditoInicial
        } = req.body;
        
        // const [result] = await db.query (
        //     "UPDATE casa_credito SET costoCasa = ?, enganche = ?, plazo = ?, CreditoInicial = ? WHERE id = ?", [costoCasa, enganche, plazo, CreditoInicial, id]
        // );

        const [rowsUpdate] = await CasaModel.update({
            costoCasa, enganche, plazo, CreditoInicial 
        }, {
            where: { id }
        });

        // if (result.affectedRows === 0){
        if (rowsUpdate === 0){
            return res.status(404).json({ message: "Registro no encontrado" });  
        }
        res.status(200).json ({ message: "Registro actualizado correctamente" });
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al actualizar los datos" });
    }

}


export const deleteCreditCasa = async (req, res) => {
    try {
        const { id } = req.params;
        
        // const [result] = await db.query (
        //     "DELETE FROM casa_credito WHERE id = ?", [id]
        // );
        const deleted = await CasaModel.destroy({
            where: { id }
        });



        // if (result.affectedRows === 0){
        if (deleted === 0){
            return res.status(404).json({ message: "Registro no encontrado" });  
        }
        res.status(200).json ({ message: "Registro eliminado correctamente" });
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error al eliminar el registro" });
    }

}

