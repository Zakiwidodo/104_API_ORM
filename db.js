const { Sequelize } = require('sequelize');

// Sesuaikan username, password, dan host MySQL kamu
const sequelize = new Sequelize('perpustakaan', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

module.exports = sequelize;

