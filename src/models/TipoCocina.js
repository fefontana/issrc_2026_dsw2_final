import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

const TipoCocina = sequelize.define('TipoCocina', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false, unique: true }
});
module.exports = TipoCocina;