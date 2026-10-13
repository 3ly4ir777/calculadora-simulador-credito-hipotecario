// models/TipoCredito.js

module.exports = (sequelize, DataTypes) => {
    const TipoCredito = sequelize.define('TipoCredito', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: { // Ej: "Bancos (Banca Comercial)", "INFONAVIT", "FOVISSSTE"
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        esquema: { // Ej: "Sector Privado", "Sector Público", "General"
            type: DataTypes.STRING(100),
            allowNull: true
        },
        descripcion: { // Descripción detallada del esquema
            type: DataTypes.TEXT,
            allowNull: true
        },
        aplica_cofinanciamiento: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        tableName: 'tipos_credito',
        timestamps: true
    });

    // Definición de asociaciones (se agregan en index.js)
    // TipoCredito.associate = (models) => { /* ... */ };

    return TipoCredito;
};