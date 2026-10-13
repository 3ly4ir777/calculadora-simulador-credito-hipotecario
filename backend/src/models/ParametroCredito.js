// models/ParametroCredito.js

module.exports = (sequelize, DataTypes) => {
    const ParametroCredito = sequelize.define('ParametroCredito', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        valor: { // El valor específico del requisito (Ej: "78 años", "10%", "500 puntos")
            type: DataTypes.STRING,
            allowNull: false
        },
        unidad: { // Ej: "años", "porcentaje", "puntos", "meses"
            type: DataTypes.STRING(50),
            allowNull: true
        },
        nota: { // Cualquier aclaración adicional para ese parámetro
            type: DataTypes.TEXT,
            allowNull: true
        },
        // foreign keys: tipoCreditoId y requisitoId serán agregadas por Sequelize
    }, {
        tableName: 'parametros_credito',
        timestamps: true
    });

    return ParametroCredito;
};