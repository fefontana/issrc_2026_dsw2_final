
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

const RecetaIngrediente = sequelize.define('RecetaIngrediente', {
  cantidad: { type: DataTypes.FLOAT, allowNull: false },
  unidad: { type: DataTypes.STRING, allowNull: false } // ej: 'gramos', 'tazas'
});
module.exports = RecetaIngrediente;

