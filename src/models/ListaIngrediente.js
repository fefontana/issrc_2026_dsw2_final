

const ListaIngrediente = sequelize.define('ListaIngrediente', {
  cantidad: { type: DataTypes.FLOAT, allowNull: false },
  unidad: { type: DataTypes.STRING, allowNull: false }
});