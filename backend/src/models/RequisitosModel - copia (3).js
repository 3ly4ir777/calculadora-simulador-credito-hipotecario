import {DataTypes} from 'sequelize';
import db from '../database/connection.js';

const sequelize = db;
const RequisitosModel = sequelize.define('requisitos', {



id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    
};

nomb

});
export default RequisitosModel;