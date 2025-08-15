const quoteModel = require('../models/quoteModel.model');

exports.getQuotes = async (req, res) => {
    try {
        const quotes = await quoteModel.find();
        res.render('quoteView', { quotes });
    } catch (error) {
        console.error('Error fetching quotes:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

exports.createQuote = async (req, res) => {
    try {
        const newQuote = new quoteModel(req.body);
        await newQuote.save();
        res.redirect('/');
    } catch (error) {
        console.error('Error creating quote:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}
