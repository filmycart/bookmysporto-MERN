const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const authRouter = require("./routes/auth/auth-routes")

// Connect to MongoDB
mongoose.connect('mongodb+srv://bookmysporto_db_user:Nachiyar*1984@bookmysporto-mern.7bdyiwc.mongodb.net/?appName=bookmysporto-MERN').then(()=>console.log('MongoDB connected')).catch(err=>console.log(err)); 

// Middleware to parse JSON bodies
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:3000', // Adjust the origin as needed
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization','Cache-Control-Allow-Origin','Expires','Pragma'],
    credentials: true
})); 

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// Sample route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/auth', authRouter);

// Additional route to demonstrate JSON response
app.get('/api/data', (req, res) => {
  res.json({ message: 'This is a JSON response', status: 'success' });
}); 