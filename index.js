// Import Libraries
import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import fs from 'fs/promises';
import { GoogleGenAI } from '@google/genai';

// Setup Express App and Multer for File Uploads
const app       = express();
const upload    = multer({ dest: 'uploads/' });
// Setup AI Client
const ai        = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Set Default Gemini Model
const DEFAULT_MODEL = 'gemini-2.5-flash';
// Set to parse JSON request bodies
app.use(express.json());

// Start the Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Endpoint to Generate Content from TEXT Prompt --------------------------------
app.post('/generate-text', async (req, res) => {
    const { prompt, model } = req.body;

    // Try to generate content using the specified model or default model
    try {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents: prompt
        });
        // Result Response
        res.status(200).json({ result: response.text });
    }
    // Catch and handle if there is any errors
    catch (e) {
        console.log(e);
        res.status(500).json({ message : e.message });
    };
});

// Endpoint to Generate Content from Uploaded DOCUMENT --------------------------
app.post('/generate-from-document', upload.single('document'), async (req, res) => {
    const {prompt} = req.body;
    const base64Image = req.file.buffer.toString('base64');

    // Try to generate content using the specified model or default model
    try {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents:
            [
                { text : prompt ?? "Tolong buatkan ringkasa dari dokumen berikut.", type:text },
                { inlineData : { data : base64Image, mimeType :req.file.mimetype }}
            ],
        });
        // Result Response
        res.status(200).json({ result: response.text });
    }
    
    // Catch and handle if there is any errors
    catch (e) {
        console.log(e);
        res.status(500).json({ message : e.message });
    }
})

// Endpoint to Generate Content from Uploaded IMAGE -----------------------------
app.post('/generate-from-image', upload.single('image'), async (req, res) => {
    const {prompt} = req.body;
    const base64Image = req.file.buffer.toString('base64');

    // Try to generate content using the specified model or default model
    try {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents:
            [
                { type:prompt, type:text },
                { inlineData : { data : base64Image, mimeType :req.file.mimetype }}
            ],
        });
        // Result Response
        res.status(200).json({ result: response.text });
    }
    
    // Catch and handle if there is any errors
    catch (e) {
        console.log(e);
        res.status(500).json({ message : e.message });
    }
})

// Endpoint to Generate Content from Uploaded SOUND -----------------------------
app.post('/generate-from-audio', upload.single('audio'), async (req, res) => {
    const {prompt} = req.body;
    const base64Image = req.file.buffer.toString('base64');

    // Try to generate content using the specified model or default model
    try {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents:
            [
                { text : prompt ?? "Tolong buatkan transkrip dari rekaman berikut.", type:text },
                { inlineData : { data : base64Image, mimeType :req.file.mimetype }}
            ],
        });
        // Result Response
        res.status(200).json({ result: response.text });
    }
    
    // Catch and handle if there is any errors
    catch (e) {
        console.log(e);
        res.status(500).json({ message : e.message });
    }
})