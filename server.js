// server.js

/**
 * Express Backend for After-School Lessons App
 * Handles lesson retrievals, order creations, and lesson updates.
 * Includes middleware for logging, static file serving, and JSON parsing.
 * Connected to MongoDB Atlas using native MongoDB driver.
*/


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// ---------- LOGGER MIDDLEWARE ----------
// Middleware: Logs every incoming request with timestamp 
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ---------- STATIC FILES MIDDLEWARE ----------
// Serves lesson images from the images folder
app.use('/images', express.static(path.join(__dirname, 'images')));

// ---------- MONGODB CONNECTION ----------
const uri = process.env.MONGODB_URI; // from .env
const client = new MongoClient(uri); 

let db;

async function getDb() {
  if (!db) {
    await client.connect();
    db = client.db(process.env.DB_NAME); // "fullstack"
    console.log('✅ Connected to MongoDB');
  }
  return db;
}

// ---------- ROUTES ----------

// GET /lessons  -> return all lessons from MongoDB
app.get('/lessons', async (req, res) => {
  try {
    const db = await getDb();
    const lessons = await db.collection('lesson').find({}).toArray();
    res.json(lessons);
  } catch (err) {
    console.error('Error fetching lessons:', err);
    res.status(500).json({ error: 'Failed to fetch lessons' });
  }
});

// POST /orders  -> save a new order to "order" collection
app.post('/orders', async (req, res) => {
  try {
    const db = await getDb();
    const order = req.body;

   // Basic payload validation for creating an order.
   // Ensures the request contains name, phone, and an array of items before saving to MongoDB.
    if (!order || !order.name || !order.phone || !Array.isArray(order.items)) {
      return res.status(400).json({ error: 'Invalid order payload' });
    }

    order.createdAt = new Date().toISOString();

    const result = await db.collection('order').insertOne(order);

    res.status(201).json({
      message: 'Order saved',
      orderId: result.insertedId
    });
  } catch (err) {
    console.error('Error saving order:', err);
    res.status(500).json({ error: 'Failed to save order' });
  }
});

// PUT /lessons/:id  -> update any field on a lesson (e.g. "space")
app.put('/lessons/:id', async (req, res) => {
  try {
    const db = await getDb();
    const { id } = req.params;
    const updates = req.body; // e.g. { space: 3 }

    const result = await db.collection('lesson').updateOne(
      { _id: new ObjectId(id) },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    res.json({ message: 'Lesson updated' });
  } catch (err) {
  console.error(`Error updating lesson with ID ${req.params.id}:`, err); 
  res.status(500).json({ error: 'Failed to update lesson' });
}
});

// ---------- START SERVER ----------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
