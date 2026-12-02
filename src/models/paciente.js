import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Paciente = sequelize.define('Paciente', {
  dni: { 
    type: DataTypes.INTEGER,
    allowNull: false 
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  }
});

export default Paciente;