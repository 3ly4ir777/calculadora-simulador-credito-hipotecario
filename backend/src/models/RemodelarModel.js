// export const createCreditRemodelar = async (db) => {
//     const query =
//         `CREATE TABLE IF NOT EXISTS remodelar_credito (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         RemodelarCasa INT,
//         TiempoPlazo INT,
//         CreditoInicial VARCHAR(150)
//     );`;

//     await db.query (query);
// }


import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const RemodelarModel = sequelize.define('remodelar_credito', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    RemodelarCasa: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    TiempoPlazo: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    CreditoInicial: {
        type: DataTypes.STRING(250),
        allowNull: false
    }

},
{    tableName: 'remodelar_credito',
    timestamps: false
}
);

export default RemodelarModel;