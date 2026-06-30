const canvas = document.getElementById("scroll-canvas");
const context = canvas.getContext("2d", { alpha: false }); // Optimize for no transparency

const frameCount = 240;
const currentFrame = index => (
    `./frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
);

// Preload images into an array so they are ready instantly
const images = [];
let imagesLoaded = 0;

const initCanvas = () => {
    // Set internal canvas resolution to the first frame's resolution
    canvas.width = images[1].width;
    canvas.height = images[1].height;
    context.drawImage(images[1], 0, 0);
};

for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
        imagesLoaded++;
        if (i === 1) { // First image loaded
            initCanvas();
        }
    };
    images[i] = img;
}

const updateImage = index => {
    if (images[index] && images[index].complete) {
        context.drawImage(images[index], 0, 0);
    }
};

const steps = document.querySelectorAll('.step');

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / maxScrollTop;

    // Calculate frame index
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
    );

    requestAnimationFrame(() => updateImage(frameIndex + 1));

    // Make the heading disappear after 30 frames of scroll
    if (steps.length > 0) {
        if (frameIndex > 30) {
            steps[0].className = 'step inactive-up';
        } else {
            steps[0].className = 'step active';
        }
    }
});

// Initialize first step
steps[0].className = 'step active';

// Try rendering initial frame directly in case it's already cached
updateImage(1);
