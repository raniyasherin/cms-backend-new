// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const authRoutes = require('./routes/auth');
// const customerRoutes = require('./routes/customers');

// // Load env variables
// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 4000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/customers', customerRoutes);

// // Root test route
// app.get('/', (req, res) => {
//   res.send('API is running...');
// });

// // Start server
// const PORT = process.env.PORT || 4000;
// app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));


const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
const authRoutes = require('./routes/auth');
const customerRoutes = require('./routes/customers');

app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));

