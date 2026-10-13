// export const createCreditTerreno = async (db) => {
//     const query =
//         `CREATE TABLE IF NOT EXISTS terreno_credito (
//          id INT AUTO_INCREMENT PRIMARY KEY,
//          costoTereno INT,
//          engancheTerreno INT,
//          plazoTerreno INT,
//          CreditoTerreno VARCHAR(250)
//     );`;

//     await db.query (query);
// }

import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const TerrenoModel = sequelize.define('terreno_credito', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    costoTerreno: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    engancheTerreno: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    plazoTerreno: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    CreditoTerreno: {
        type: DataTypes.STRING(250),
        allowNull: false
    }

},
{    tableName: 'terreno_credito',
    timestamps: false
}
);

export default TerrenoModel;