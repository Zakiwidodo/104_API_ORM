const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Komik = sequelize.define('Komik', {
  judul: {
    type: DataTypes.STRING,
    allowNull: false
  },
  penulis: {
    type: DataTypes.STRING,
    allowNull: false
  },
  penerbit: {
    type: DataTypes.STRING
  },
  tahun_terbit: {
    type: DataTypes.INTEGER
  },
  stok: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'komik' // Menentukan nama tabel di database
});

module.exports = Komik;