import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

const Categoria = sequelize.define('Categoria', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false, unique: true }
});
module.exports = Categoria;