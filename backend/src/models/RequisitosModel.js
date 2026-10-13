// models/Requisito.js

module.exports = (sequelize, DataTypes) => {
    const Requisito = sequelize.define('Requisito', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: { // Ej: "Edad", "CAT", "Plazo Maximo", "Enganche Minimo", "Score Crediticio"
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        descripcion: { // Breve descripción del requisito
            type: DataTypes.TEXT,
            allowNull: true
        },
        tipo_dato: { // Ej: "numerico", "texto", "rango", "porcentaje"
            type: DataTypes.STRING(50),
            allowNull: true
        }
    }, {
        tableName: 'requisitos',
        timestamps: true
    });

    // Definición de asociaciones (se agregan en index.js)
    // Requisito.associate = (models) => { /* ... */ };

    return Requisito;
};