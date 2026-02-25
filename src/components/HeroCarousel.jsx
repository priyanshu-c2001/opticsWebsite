'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: 'https://india.ray-ban.com/media/wysiwyg/mb-main.jpg',
            title: 'Summer Collection',
            tagline: 'Bold. Bright. Unfiltered.',
        },
        {
            id: 2,
            image: 'https://india.ray-ban.com/media/wysiwyg/Rb_sunglasses_clp_opti/07_Sunglasses_Page_Hero_Banner_Desktop_-_1920x800px.jpg',
            title: 'hustlr z',
            tagline: 'Bolder. Brighter. Unfiltered.',
        },
        {
            id: 3,
            image: 'https://india.ray-ban.com/media/wysiwyg/home/image_3_.png',
            title: 'New Arrivals',
            tagline: 'Style meets comfort.',
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 2000);

        return () => clearInterval(interval);
    }, [slides.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="relative w-full h-[672px] bg-black overflow-hidden">
            <div className="relative w-full h-full">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${index === currentSlide
                                ? 'opacity-100 translate-x-0'
                                : index > currentSlide
                                    ? 'opacity-0 translate-x-full'
                                    : 'opacity-0 -translate-x-full'
                            }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/30" />

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                            <h2 className="text-5xl md:text-6xl font-bold text-center mb-2">
                                {slide.title}
                            </h2>
                            <p className="text-xl md:text-2xl text-center mb-8 font-light">
                                {slide.tagline}
                            </p>
                            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors text-lg">
                                Shop Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <button
                onClick={prevSlide}
                className="absolute left-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-8 h-8" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300"
                aria-label="Next slide"
            >
                <ChevronRight className="w-8 h-8" />
            </button>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`transition-all duration-300 rounded-full ${index === currentSlide
                                ? 'bg-white w-8 h-3'
                                : 'bg-white/50 w-3 h-3 hover:bg-white/75'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}

export default HeroCarousel;