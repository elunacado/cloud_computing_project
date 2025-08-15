const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = 501;

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/quoteRoom')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));


const quoteRoutes = require('./routes/quoteRoute.route.js');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', quoteRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


