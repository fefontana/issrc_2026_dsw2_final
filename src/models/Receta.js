import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

const Receta = sequelize.define('Receta', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT, allowNull: false },
  tiempo_preparacion: { type: DataTypes.INTEGER, allowNull: false }, // en minutos
  tiempo_coccion: { type: DataTypes.INTEGER, allowNull: false },     // en minutos
  dificultad: { type: DataTypes.ENUM('fácil', 'medio', 'difícil'), allowNull: false }
});

module.exports = Receta;
