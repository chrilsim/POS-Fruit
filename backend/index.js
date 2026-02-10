// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const path = require('path');

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Serve Angular static files
// app.use(express.static(
//   path.join(__dirname, '../POS_Fruit/dist/POS_Fruit/browser')
// ));

// // Test API
// const corsOptions = {
//   origin: "http://localhost:4200"
// };

// app.get('/api', cors(corsOptions), (req, res) => {
//   res.send('API Running');
// });

// // Angular catch-all route (must be after all API routes)
// app.get('*', (req, res) => {
//   res.sendFile(
//     path.join(__dirname, '../POS_Fruit/dist/POS_Fruit/browser/index.html')
//   );
// });

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/POS_Fruit')
//   .then(() => console.log('✅ MongoDB Connected'))
//   .catch(err => console.error(err));

// // Start server
// app.listen(3000, () => {
//   console.log('🚀 Server running on http://localhost:3000');
// });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const productRoute = require('./routes/product.route');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/POS_Fruit')
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.log(err));

// routes
app.use('/api/products', productRoute);

// test
app.get('/', (req, res) => {
  res.send('API Running...');
});

app.listen(3000, () => {
  console.log('🚀 Server running http://localhost:3000');
});

