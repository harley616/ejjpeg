const sharp = require('sharp');

async function addWatermark(inputImagePath, outputImagePath, watermarkImagePath) {
	try {
		const watermarkBuffer = await sharp(watermarkImagePath)
			.resize({ width: 1000 }) // Adjust watermark size as needed
			.toBuffer();

		await sharp(inputImagePath)
			.composite([{ input: watermarkBuffer, gravity: 'southeast' }]) // 'southeast' puts it in the bottom right corner
			.toFile(outputImagePath);

		console.log(`Watermarked image saved to ${outputImagePath}`);
	} catch (error) {
		console.error('Error adding watermark:', error);
	}
}

module.exports = addWatermark
