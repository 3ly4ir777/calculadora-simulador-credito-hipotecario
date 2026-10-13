// export const createCreditHipoteca = async (db) => {
//     const query =
//         `CREATE TABLE IF NOT EXISTS hipoteca_credito (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         debeCredito INT,
//         valeCasa INT,
//         plazoHipoteca INT
//     );`;

//     await db.query (query);
// }

import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const HipotecaModel = sequelize.define('hipoteca_credito', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    debeCredito: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valeCasa: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    plazoHipoteca: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

},
{    tableName: 'hipoteca_credito',
    timestamps: false
}
);

export default HipotecaModel;