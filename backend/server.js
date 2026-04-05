import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vemathbharath', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Quote Request Schema
const quoteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  insuranceType: { type: String, required: true },
  message: { type: String },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

const Quote = mongoose.model('Quote', quoteSchema);

// Nodemailer Transporter Setup
const transporter = nodemailer.createTransport({
  service: 'gmail', // Use corresponding service or SMTP
  auth: {
    user: process.env.EMAIL_USER || 'dummy@gmail.com',
    pass: process.env.EMAIL_PASS || 'dummypass',
  },
});

// Routes
// Get all quotes (for Admin Dashboard)
app.get('/api/quotes', async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit a quote request
app.post('/api/quotes', async (req, res) => {
  try {
    const newQuote = new Quote(req.body);
    const savedQuote = await newQuote.save();

    // Send email notification
    /*
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'connect@vemathbharathinsurance.com',
      subject: `New Quote Request: ${savedQuote.insuranceType}`,
      text: `
        Name: ${savedQuote.name}
        Phone: ${savedQuote.phone}
        Email: ${savedQuote.email}
        Insurance Type: ${savedQuote.insuranceType}
        Message: ${savedQuote.message}
      `
    };
    
    // Uncomment when SMTP is ready
    // await transporter.sendMail(mailOptions);
    */

    res.status(201).json(savedQuote);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Basic endpoint
app.get('/', (req, res) => {
  res.send('Vemath Bharat Insurance API Running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
