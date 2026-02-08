const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (uploads)
app.use('/uploads', express.static(UPLOADS_DIR));

// Config Storage (In-memory cache for simplicity, but reads from disk)
let appConfig = {};

// Initialize Config File if not exists
if (!fs.existsSync(CONFIG_FILE)) {
    const initialConfig = {
        products: [], // Will be populated by frontend initial save or migration
        contactInfo: {},
        homepageConfig: {},
        analytics: { totalVisits: 0, todayVisits: 0, pageViews: 0, visitors: [] }
    };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(initialConfig, null, 2));
    appConfig = initialConfig;
} else {
    try {
        appConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    } catch (e) {
        console.error("Error reading config file:", e);
    }
}

// Routes

// 1. Get Config
app.get('/api/config', (req, res) => {
    try {
        // Always read fresh from disk in case it was changed manually
        if (fs.existsSync(CONFIG_FILE)) {
            const data = fs.readFileSync(CONFIG_FILE, 'utf8');
            res.json(JSON.parse(data));
        } else {
            res.json(appConfig);
        }
    } catch (e) {
        res.status(500).json({ error: 'Failed to read config' });
    }
});

// 2. Save Config
app.post('/api/save-config', (req, res) => {
    try {
        const newConfig = req.body;
        // Merge with existing config to prevent data loss of partial updates if needed
        // But here we expect full config object or specific sections
        // For simplicity, let's assume the frontend sends the specific sections it wants to update
        
        // Actually, the store sends separate parts usually. 
        // Let's support partial updates at root level keys
        const currentConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
        const updatedConfig = { ...currentConfig, ...newConfig };
        
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(updatedConfig, null, 2));
        appConfig = updatedConfig;
        
        res.json({ success: true, message: 'Configuration saved' });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Failed to save config' });
    }
});

// 3. Image Upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, UPLOADS_DIR)
    },
    filename: function (req, file, cb) {
        // Sanitize filename and add timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext)
    }
});

const upload = multer({ storage: storage });

app.post('/api/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    // Return the URL relative to the server root (or absolute if configured)
    // In production with Nginx, this path /uploads/filename.jpg depends on proxy setup
    // We will return a relative path that works if /uploads is served at root
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
});

// 4. List Images
app.get('/api/images', (req, res) => {
    fs.readdir(UPLOADS_DIR, (err, files) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to list images' });
        }
        // Filter for image files only (optional, simple extension check)
        const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
        
        const fileList = imageFiles.map(file => ({
            name: file,
            url: `/uploads/${file}`,
            // You could add creation time etc. if using fs.stat
        }));
        
        res.json(fileList);
    });
});

// 5. Delete Image
app.delete('/api/images/:filename', (req, res) => {
    const filename = req.params.filename;
    // basic sanitization to prevent directory traversal
    const safeFilename = path.basename(filename);
    const filePath = path.join(UPLOADS_DIR, safeFilename);

    if (fs.existsSync(filePath)) {
        fs.unlink(filePath, (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to delete file' });
            }
            res.json({ success: true });
        });
    } else {
        res.status(404).json({ error: 'File not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
