
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

const ListaCompras = sequelize.define('ListaCompras', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false }
});

export default ListaCompras;
