const express = require('express');
const path = require('path');
const fs = require('fs');
const addWatermark = require('./watermark')

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));


// Serve static files from the 'assets' folder
app.use('assets', express.static(path.join(__dirname, 'public/assets')));

// API endpoint to get the list of image files
app.get('/api/images', (req, res) => {
	const assetsDir = path.join(__dirname, 'public/assets');
	fs.readdir(assetsDir, (err, files) => {
		if (err) {
			return res.status(500).json({ error: 'Unable to scan directory' });
		}

		const imageFiles = files.filter(file => {
			return ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg'].includes(path.extname(file).toLowerCase());
		});

		// for (const image of imageFiles) {
		// 	addWatermark(path.join(__dirname, 'public/assets', image), path.join(__dirname, 'public/assets', "watermark-" + image), path.join(__dirname, 'public/assets', "watermark.png"))
		// }
		res.json(imageFiles);
	});
});

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
