// Photo Gallery JavaScript Code

const images = ['image1.jpg', 'image2.jpg', 'image3.jpg']; // Add your image file names here

let currentIndex = 0;

function showImage(index) {
    const gallery = document.getElementById('photo-gallery');
    if (index >= 0 && index < images.length) {
        gallery.src = images[index];
    }
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}

function previousImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}

// Initialize gallery
showImage(currentIndex);

// Add event listeners for next and previous buttons
document.getElementById('next-button').addEventListener('click', nextImage);
document.getElementById('prev-button').addEventListener('click', previousImage);