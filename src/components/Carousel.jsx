import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import '../styles/Carousel.css';

// Import images
import image1 from '../images/home/Home-carrusel/home-carrusel-image-01.png';
import image2 from '../images/home/Home-carrusel/home-carrusel-image-02.png';
import image3 from '../images/home/Home-carrusel/home-carrusel-image-03.png';
import image4 from '../images/home/Home-carrusel/home-carrusel-image-04.png';

const images = [image1, image2, image3, image4];

function HomeCarousel() {
    return (
        <div className="carousel-wrapper">
            <Carousel
                autoPlay
                infiniteLoop
                showThumbs={false}
                showStatus={false}
                showIndicators={true}
                interval={5000}
                emulateTouch={true}
            >
                {images.map((src, index) => (
                    <div key={index} className="carousel-aspect-ratio">
                        <img src={src} alt={`Carousel slide ${index + 1}`} className="carousel-image" />
                    </div>
                ))}
            </Carousel>
        </div>
    );
}

export default HomeCarousel;
