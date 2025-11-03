const express = require('express');
const dotenv = require('dotenv');
const { initDB } = require('./models');


dotenv.config();
const app = express();
app.use(express.json());


// Routes
const employeeRoutes = require('./routes/employeeRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');


app.use('/api/employees', employeeRoutes);
app.use('/api/enquiries', enquiryRoutes);


app.get('/', (req, res) => res.send('CRM API running'));


const PORT = process.env.PORT || 3000;


const start = async () => {
try {
await initDB();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
} catch (err) {
console.error('Failed to start server:', err);
}
};


start();