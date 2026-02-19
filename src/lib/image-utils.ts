import imageCompression from 'browser-image-compression';

export async function processImage(file: File): Promise<string> {
    // Compression options
    const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1024,
        useWebWorker: true,
    };

    try {
        const compressedFile = await imageCompression(file, options);
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(compressedFile);
        });
    } catch (error) {
        console.error("Image processing error:", error);
        throw error;
    }
}

export function cropToSquare(dataUrl: string): Promise<string> {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const size = Math.min(img.width, img.height);
            canvas.width = 800; // Target size
            canvas.height = 800;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                const offsetX = (img.width - size) / 2;
                const offsetY = (img.height - size) / 2;
                ctx.drawImage(img, offsetX, offsetY, size, size, 0, 0, 800, 800);
                resolve(canvas.toDataURL('image/jpeg', 0.8));
            }
        };
        img.src = dataUrl;
    });
}
