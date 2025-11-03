const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');


const Employee = sequelize.define('Employee', {
id: {
type: DataTypes.INTEGER,
autoIncrement: true,
primaryKey: true
},
name: {
type: DataTypes.STRING,
allowNull: true
},
email: {
type: DataTypes.STRING,
allowNull: false,
unique: true,
validate: { isEmail: true }
},
password: {
type: DataTypes.STRING,
allowNull: false
}
}, {
tableName: 'employees'
});


module.exports = Employee;