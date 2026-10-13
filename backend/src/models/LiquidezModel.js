// export const createCreditLiquidez = async (db) => {
//     const query =
//         `CREATE TABLE IF NOT EXISTS liquidez_credito (
//          id INT AUTO_INCREMENT PRIMARY KEY,
//          dineroCredito INT,
//          valeCasaLiquidez INT,
//          plazoLiquidez INT
//     );`;

//     await db.query (query);
// }

import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const LiquidezModel = sequelize.define('liquidez_credito', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    dineroCredito: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valeCasaliquidez: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    plazoLiquidez: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

},
{    tableName: 'liquidez_credito',
    timestamps: false
}
);

export default LiquidezModel;