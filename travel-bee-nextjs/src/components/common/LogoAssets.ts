import logoImage from '../../assets/images/Travel_Bee_Logo.png';
import logoTransparent from '../../assets/images/Travel_Bee_Logo_TRANSPARENT.png';

// Preload images for better performance
const preloadImages = () => {
  if (typeof window !== 'undefined') {
    const img1 = new Image();
    const img2 = new Image();
    img1.src = logoImage.src || logoImage;
    img2.src = logoTransparent.src || logoTransparent;
  }
};

// Call preload immediately
preloadImages();

export { logoImage, logoTransparent };
