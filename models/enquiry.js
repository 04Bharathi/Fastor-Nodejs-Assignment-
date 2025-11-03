const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');


const Enquiry = sequelize.define('Enquiry', {
id: {
type: DataTypes.INTEGER,
autoIncrement: true,
primaryKey: true
},
name: {
type: DataTypes.STRING,
allowNull: false
},
email: {
type: DataTypes.STRING,
allowNull: false,
validate: { isEmail: true }
},
courseInterest: {
type: DataTypes.STRING,
allowNull: true
},
claimed: {
type: DataTypes.BOOLEAN,
defaultValue: false
}
}, {
tableName: 'enquiries'
});


module.exports = Enquiry;