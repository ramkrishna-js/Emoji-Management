const sharp = require('sharp');

async function resizeImage(buffer) {
    // Discord emoji limit: 256kb
    // We will resize to 128x128 max and ensure it's under the limit by converting to optimized PNG or GIF
    // Note: Sharp handles GIFs but for animated emojis we might need to ensure we keep animation. 
    // Sharp's default gif output might not be optimized enough, but let's try standard settings.

    try {
        const metadata = await sharp(buffer).metadata();
        const isAnimated = metadata.format === 'gif';

        let pipeline = sharp(buffer, { animated: isAnimated })
            .resize({ 
                width: 128, 
                height: 128, 
                fit: 'inside',
                withoutEnlargement: true 
            });

        if (isAnimated) {
             return await pipeline.gif({ colours: 64 }).toBuffer(); // Reduce colors to save size
        } else {
             return await pipeline.png({ compressionLevel: 9 }).toBuffer();
        }
    } catch (error) {
        console.error('Error resizing image:', error);
        throw error;
    }
}

module.exports = { resizeImage };
