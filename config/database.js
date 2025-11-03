const { Sequelize } = require('sequelize');
require('dotenv').config();


const dialect = process.env.DB_DIALECT || 'sqlite';


const sequelize = new Sequelize({
dialect: dialect,
storage: process.env.DB_STORAGE || './crm_db.sqlite',
logging: false // set to console.log for debugging
});


module.exports = sequelize;