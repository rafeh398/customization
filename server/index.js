const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // 1. Import Mongoose

const app = express();
app.use(cors());
app.use(express.json());

// 2. Connect to MongoDB (Replace with your Atlas URI if using Cloud)
mongoose.connect('mongodb+srv://rafeh398_db_user:google123@cluster0.iuw0ju1.mongodb.net/?appName=Cluster0')
  .then(() => console.log("Connected to MongoDB..."))
  .catch(err => console.error("Could not connect:", err));

// 3. Define the Schema
const themeSchema = new mongoose.Schema({
  name: String, // You could name this "Spring Collection" etc.
  sections: Array, // This stores your entire JSON array
  lastUpdated: { type: Date, default: Date.now }
});

const Theme = mongoose.model('Theme', themeSchema);

// 4. Update the Save Route
app.post('/api/save-theme', async (req, res) => {
  try {
    const { sections } = req.body;
    
    // We'll use 'findOneAndReplace' to always keep one active theme for the demo
    // In production, you'd find by userId
    const updatedTheme = await Theme.findOneAndUpdate(
      { name: "Default Theme" }, 
      { sections: sections, lastUpdated: Date.now() },
      { upsert: true, new: true } 
    );

    console.log("Theme Saved to MongoDB!");
    res.json({ message: "Saved to Database!", data: updatedTheme });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Update the Get Route
app.get('/api/get-theme', async (req, res) => {
  try {
    const theme = await Theme.findOne({ name: "Default Theme" });
    res.json(theme ? theme.sections : []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));