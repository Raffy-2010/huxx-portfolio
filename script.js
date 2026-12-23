// HUXX IMAGE SHUFFLE
const huxxImage = document.querySelector("#huxx-image");

const huxxImages = [
    "huxx-1.png",
    "huxx-2.png",
    "huxx-3.png"
];

let currentImage = 0;

if (huxxImage) {
    setInterval(() => {
        currentImage = (currentImage + 1) % huxxImages.length;

        huxxImage.style.opacity = "0";

        setTimeout(() => {
            huxxImage.src = huxxImages[currentImage];
            huxxImage.style.opacity = "1";
        }, 700);

    }, 5000);
}