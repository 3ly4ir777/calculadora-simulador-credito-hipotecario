// export const createCreditCasa = async (db) => {
//     const query =
//         `CREATE TABLE IF NOT EXISTS casa_credito (
//          id INT AUTO_INCREMENT PRIMARY KEY,
//          costoCasa INT,
//          enganche INT,
//          plazo INT,
//          CreditoInicial VARCHAR(250)
//     );`;

//     await db.query (query);
// }

// import { DataTypes } from 'sequelize';
// import sequelize from '../config/db.js';

import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const CasaModel = sequelize.define('casa_credito', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    costoCasa: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    enganche: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    plazo: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    CreditoInicial: {
        type: DataTypes.STRING(250),
        allowNull: false
    }

},
{    tableName: 'casa_credito',
    timestamps: false
}
);

export default CasaModel;