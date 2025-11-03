const sequelize = require('../config/database');
const Employee = require('./employee');
const Enquiry = require('./enquiry');


// Set associations here to avoid circular require problems
Enquiry.belongsTo(Employee, { as: 'counselor', foreignKey: 'counselorId' });
Employee.hasMany(Enquiry, { foreignKey: 'counselorId', as: 'enquiries' });


const initDB = async () => {
// Sync models with DB
// For development it's okay to use { alter: true } to update columns without dropping data.
await sequelize.sync();
};


module.exports = {
sequelize,
Employee,
Enquiry,
initDB
};