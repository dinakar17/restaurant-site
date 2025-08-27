"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  Star,
  ChefHat,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Utensils,
  Car,
} from "lucide-react";
import ContactSection from "./ContactSection";
import Link from "next/link";
import Image from "next/image";

// Smooth scroll function
const smoothScroll = (targetId: string) => {
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

// Navigation Component
const Navigation = ({ scrolled }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    smoothScroll(targetId);
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-xl border-b border-orange-500/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
              <ChefHat className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-200 bg-clip-text text-transparent">
                KRISHNA VEG
              </div>
              <div className="text-xs text-orange-400/70 tracking-widest font-light">
                PURE VEGETARIAN
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-12">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="text-white/90 hover:text-orange-400 transition-all duration-300 text-sm tracking-wider font-light cursor-pointer"
            >
              HOME
            </a>
            <Link
              href="/menu"
              className="text-white/90 hover:text-orange-400 transition-all duration-300 text-sm tracking-wider font-light flex items-center space-x-1"
            >
              <span>MENU</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
            <a
              href="#gallery"
              onClick={(e) => handleNavClick(e, "gallery")}
              className="text-white/90 hover:text-orange-400 transition-all duration-300 text-sm tracking-wider font-light cursor-pointer"
            >
              GALLERY
            </a>
            <a
              href="#testimonials"
              onClick={(e) => handleNavClick(e, "testimonials")}
              className="text-white/90 hover:text-orange-400 transition-all duration-300 text-sm tracking-wider font-light cursor-pointer"
            >
              REVIEWS
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="text-white/90 hover:text-orange-400 transition-all duration-300 text-sm tracking-wider font-light cursor-pointer"
            >
              CONTACT
            </a>

            <div className="flex items-center space-x-6 ml-8 pl-8 border-l border-white/20">
              <div className="text-orange-400 text-sm font-light tracking-wide">
                +91-9876543210
              </div>
              <a
                href="https://zomato.com/pune/krishna-veg-nigdi"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-8 py-3 text-sm tracking-wider font-medium hover:shadow-2xl hover:shadow-orange-400/25 transition-all duration-300 transform hover:scale-105"
              >
                ORDER NOW
              </a>
            </div>
          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div
                className={`w-full h-0.5 bg-white transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              ></div>
              <div
                className={`w-full h-0.5 bg-white transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              ></div>
              <div
                className={`w-full h-0.5 bg-white transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              ></div>
            </div>
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-orange-400/20">
            <div className="px-6 py-8 space-y-6">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "home")}
                className="block text-white/90 hover:text-orange-400 transition-all duration-300 text-lg tracking-wider cursor-pointer"
              >
                HOME
              </a>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
                className="block text-white/90 hover:text-orange-400 transition-all duration-300 text-lg tracking-wider cursor-pointer"
              >
                ABOUT US
              </a>
              <Link
                href="/menu"
                className="block text-white/90 hover:text-orange-400 transition-all duration-300 text-lg tracking-wider flex items-center space-x-2"
              >
                <span>MENU</span>
                <ExternalLink className="h-4 w-4" />
              </Link>
              <a
                href="#gallery"
                onClick={(e) => handleNavClick(e, "gallery")}
                className="block text-white/90 hover:text-orange-400 transition-all duration-300 text-lg tracking-wider cursor-pointer"
              >
                GALLERY
              </a>
              <a
                href="#testimonials"
                onClick={(e) => handleNavClick(e, "testimonials")}
                className="block text-white/90 hover:text-orange-400 transition-all duration-300 text-lg tracking-wider cursor-pointer"
              >
                REVIEWS
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="block text-white/90 hover:text-orange-400 transition-all duration-300 text-lg tracking-wider cursor-pointer"
              >
                CONTACT
              </a>
              <div className="pt-6 border-t border-white/20">
                <div className="text-orange-400 text-lg font-light tracking-wide mb-4">
                  +91-9876543210
                </div>
                <a
                  href="https://zomato.com/pune/krishna-veg-nigdi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-gradient-to-r from-orange-400 to-orange-600 text-white px-8 py-4 text-center tracking-wider font-medium"
                >
                  ORDER NOW
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section Component
const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image:
        "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?w=1920&h=1080&fit=crop",
      title: "PURE VEGETARIAN",
      subtitle: "Authentic flavors, fresh ingredients, pure satisfaction",
    },
    {
      image:
        "https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?w=1920&h=1080&fit=crop",
      title: "SOUTH INDIAN DELIGHTS",
      subtitle: "Traditional dosas, idlis, and authentic South Indian cuisine",
    },
    {
      image:
        "https://images.pexels.com/photos/941869/pexels-photo-941869.jpeg?w=1920&h=1080&fit=crop",
      title: "NORTH INDIAN CLASSICS",
      subtitle: "Rich curries, fresh rotis, and flavorful North Indian dishes",
    },
    {
      image:
        "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?w=1920&h=1080&fit=crop",
      title: "CHINESE FUSION",
      subtitle: "Indo-Chinese specialties with authentic vegetarian flavors",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            layout="fill"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>
      ))}

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center space-x-4">
              <div className="flex space-x-1">
                {[...Array(4)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-orange-400 fill-current"
                  />
                ))}
                <Star className="h-5 w-5 text-orange-200 fill-current" />
              </div>
              <span className="text-orange-400 text-sm tracking-widest font-light">
                RATED 3.8/5 ON ZOMATO
              </span>
            </div>

            <h1 className="text-7xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
                {heroSlides[currentSlide].title}
              </span>
            </h1>

            <p className="text-2xl text-white/90 font-light mb-12 leading-relaxed">
              {heroSlides[currentSlide].subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                href="/menu"
                className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-12 py-4 text-sm tracking-widest font-semibold hover:shadow-2xl hover:shadow-orange-400/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>VIEW MENU</span>
                <ExternalLink className="h-4 w-4" />
              </Link>
              <a
                href="tel:+919876543210"
                className="border-2 border-white text-white px-12 py-4 text-sm tracking-widest font-semibold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="h-4 w-4" />
                <span>CALL NOW</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-orange-400" : "bg-white/30"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

// About Us Section Component
const AboutUsSection = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&h=800&fit=crop"
              alt="Krishna Veg Restaurant Interior"
              className="w-full h-full object-cover shadow-2xl"
            />
            <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-orange-400 to-orange-600 p-8 shadow-2xl">
              <div className="text-white text-center">
                <div className="text-3xl font-bold">EST.</div>
                <div className="text-3xl font-bold">2018</div>
                <div className="text-sm tracking-widest mt-2">6+ YEARS</div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex items-center mb-8">
                <ChefHat className="h-8 w-8 text-orange-400 mr-4" />
                <div className="w-16 h-px bg-orange-400"></div>
              </div>
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-orange-400 to-gray-900 bg-clip-text text-transparent">
                OUR STORY
              </h2>
            </div>

            <p className="text-xl text-gray-700 leading-relaxed">
              Krishna Veg has been serving authentic pure vegetarian cuisine in
              Nigdi, Pune since 2018. Located in the heart of Pimpri-Chinchwad,
              we've become a beloved destination for families and food lovers
              seeking fresh, flavorful meals.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Our commitment to quality shines through every dish we serve. From
              traditional South Indian breakfast items like dosas and idlis to
              rich North Indian curries and Chinese favorites, our diverse menu
              caters to every palate.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Known for our Krishna Special Ghee Biryani, unlimited breakfast
              options, and affordable family dining experience, we pride
              ourselves on using the finest ingredients and maintaining the
              highest standards of cleanliness and service.
            </p>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-2">
                  6+
                </div>
                <div className="text-gray-600 text-sm tracking-wide">
                  YEARS SERVING
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-2">
                  3.8
                </div>
                <div className="text-gray-600 text-sm tracking-wide">
                  ZOMATO RATING
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-2">
                  8000+
                </div>
                <div className="text-gray-600 text-sm tracking-wide">
                  HAPPY CUSTOMERS
                </div>
              </div>
            </div>

            <div className="pt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/menu"
                  className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-8 py-4 text-sm tracking-widest font-semibold hover:shadow-2xl hover:shadow-orange-400/25 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
                >
                  <span>VIEW MENU</span>
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+919876543210"
                  className="border-2 border-orange-400 text-orange-400 px-8 py-4 text-sm tracking-widest font-semibold hover:bg-orange-400 hover:text-white transition-all duration-300 inline-flex items-center justify-center space-x-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>CALL NOW</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Order Options Section
const OrderSection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
            <Utensils className="h-8 w-8 text-orange-400 mx-6" />
            <div className="w-20 h-px bg-gradient-to-r from-orange-400 via-transparent to-orange-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
            ORDER & DINE
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Enjoy Krishna Veg's delicious pure vegetarian cuisine through
            multiple convenient options.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="group">
            <div className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-sm border border-orange-400/20 p-8 hover:border-orange-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-400/10 text-center">
              <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Utensils className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">
                ZOMATO
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Order our delicious pure vegetarian dishes for delivery or
                pickup
              </p>
              <a
                href="https://zomato.com/pune/krishna-veg-nigdi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-red-600 text-white px-8 py-3 text-sm tracking-widest hover:bg-red-700 transition-all duration-300 font-medium"
              >
                <span>ORDER ON ZOMATO</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="group">
            <div className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-sm border border-orange-400/20 p-8 hover:border-orange-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-400/10 text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Car className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">
                SWIGGY
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Get Krishna Veg delivered fresh to your doorstep with Swiggy
              </p>
              <a
                href="https://swiggy.com/restaurants/krishna-veg-nigdi-pune-39771"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-orange-500 text-white px-8 py-3 text-sm tracking-widest hover:bg-orange-600 transition-all duration-300 font-medium"
              >
                <span>ORDER ON SWIGGY</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="group md:col-span-2 lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-sm border border-orange-400/20 p-8 hover:border-orange-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-400/10 text-center">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-wide">
                DINE IN
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Visit our restaurant for the complete Krishna Veg dining
                experience
              </p>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-400 to-orange-600 text-white px-8 py-3 text-sm tracking-widest hover:shadow-2xl hover:shadow-orange-400/25 transition-all duration-300 font-medium"
              >
                <Phone className="h-4 w-4" />
                <span>CALL TO BOOK</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Gallery Section Component
const GallerySection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentMedia, setCurrentMedia] = useState(0);

  const gallery = [
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    },
    {
      type: "image",
      url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop",
    },
  ];

  const openModal = (index: number) => {
    setCurrentMedia(index);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const goToPrevious = () => {
    setCurrentMedia((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentMedia((prev) => (prev + 1) % gallery.length);
  };

  return (
    <>
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
              <Camera className="h-8 w-8 text-orange-400 mx-6" />
              <div className="w-20 h-px bg-gradient-to-r from-orange-400 via-transparent to-orange-400"></div>
            </div>
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-orange-400 to-gray-900 bg-clip-text text-transparent">
              GALLERY
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A visual feast of our delicious pure vegetarian cuisine and
              welcoming atmosphere.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {gallery.map((item, index) => (
              <div
                key={index}
                className={`relative overflow-hidden cursor-pointer group ${
                  index % 7 === 0
                    ? "md:col-span-2 md:row-span-2"
                    : index % 5 === 0
                    ? "md:row-span-2"
                    : ""
                }`}
                style={{
                  aspectRatio:
                    index % 7 === 0 ? "1" : index % 5 === 0 ? "1/1.5" : "1",
                }}
                onClick={() => openModal(index)}
              >
                <img
                  src={item.url}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <Camera className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center">
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 text-white hover:text-orange-400 z-10"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-orange-400"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-orange-400"
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          <div className="max-w-5xl max-h-full p-6">
            <img
              src={gallery[currentMedia].url}
              alt={`Gallery ${currentMedia + 1}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white text-sm">
            {currentMedia + 1} / {gallery.length}
          </div>
        </div>
      )}
    </>
  );
};

// Testimonials Section Component
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      title: "Regular Customer",
      text: "Krishna Veg serves the best vegetarian food in Nigdi! The Krishna special ghee biryani is absolutely delicious. The unlimited breakfast is perfect for families.",
      rating: 4,
    },
    {
      name: "Rajesh Patel",
      title: "Food Blogger",
      text: "This place has become my go-to restaurant for authentic South Indian cuisine. The dosas are crispy and the sambhar is flavorful. Great value for money!",
      rating: 4,
    },
    {
      name: "Meera Joshi",
      title: "Local Resident",
      text: "Krishna Veg is conveniently located and offers a wide variety of dishes. The paneer kadai is excellent and the service is good. Highly recommended for families.",
      rating: 4,
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
            <div className="flex space-x-1 mx-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-6 w-6 text-orange-400 fill-current"
                />
              ))}
            </div>
            <div className="w-20 h-px bg-gradient-to-r from-orange-400 via-transparent to-orange-400"></div>
          </div>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-orange-400 to-white bg-clip-text text-transparent">
            CUSTOMER REVIEWS
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Discover what our valued customers say about their Krishna Veg
            dining experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-sm border border-orange-400/20 p-8 hover:border-orange-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-400/10"
            >
              <div className="mb-6">
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-orange-400 fill-current"
                    />
                  ))}
                  {[...Array(5 - testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-orange-200/30 fill-current"
                    />
                  ))}
                </div>
                <div className="text-6xl text-orange-400/20 font-serif leading-none mb-4">
                  "
                </div>
              </div>

              <p className="text-white/90 leading-relaxed mb-8 italic text-lg">
                {testimonial.text}
              </p>

              <div className="border-t border-orange-400/20 pt-6">
                <div className="font-bold text-xl text-white mb-1">
                  {testimonial.name}
                </div>
                <div className="text-orange-400 text-sm tracking-wide font-medium">
                  {testimonial.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => (
  <footer className="bg-black py-16 border-t border-orange-400/20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
            <ChefHat className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-200 bg-clip-text text-transparent">
              KRISHNA VEG
            </div>
            <div className="text-xs text-orange-400/70 tracking-widest font-light">
              PURE VEGETARIAN
            </div>
          </div>
        </div>

        <p className="text-white/70 mb-8 text-lg font-light max-w-2xl mx-auto leading-relaxed">
          Serving authentic pure vegetarian cuisine in Nigdi, Pune. Where every
          meal is prepared with love and fresh ingredients.
        </p>

        <div className="flex items-center justify-center space-x-2 mb-8">
          {[...Array(4)].map((_, i) => (
            <Star key={i} className="h-6 w-6 text-orange-400 fill-current" />
          ))}
          <Star className="h-6 w-6 text-orange-200 fill-current" />
          <span className="text-orange-400 text-sm tracking-widest font-light ml-4">
            3.8/5 ON ZOMATO
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <Link
            href="/menu"
            className="text-white/70 hover:text-orange-400 transition-colors text-sm tracking-wide"
          >
            VIEW MENU
          </Link>
          <a
            href="https://zomato.com/pune/krishna-veg-nigdi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-orange-400 transition-colors text-sm tracking-wide"
          >
            ORDER ON ZOMATO
          </a>
          <a
            href="https://swiggy.com/city/pune/krishna-veg-nigdi-rest39771"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-orange-400 transition-colors text-sm tracking-wide"
          >
            ORDER ON SWIGGY
          </a>
          <a
            href="tel:+919876543210"
            className="text-white/70 hover:text-orange-400 transition-colors text-sm tracking-wide"
          >
            CALL TO ORDER
          </a>
        </div>

        <div className="border-t border-orange-400/20 pt-8">
          <p className="text-white/50 text-sm">
            © 2024 Krishna Veg Restaurant. All rights reserved. | Plot No 166,
            Sector 25, Nigdi, Pune - 411044
          </p>
        </div>
      </div>
    </div>
  </footer>
);

// Main App Component with Custom Styles
const LuxuryRestaurant = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom CSS for orange color and animations
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .text-orange-400 { color: #fb923c; }
      .bg-orange-400 { background-color: #fb923c; }
      .border-orange-400 { border-color: #fb923c; }
      .fill-orange-400 { fill: #fb923c; }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      .animate-fade-in-up {
        animation: fadeInUp 0.8s ease-out;
      }
      
      .animate-float {
        animation: float 6s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navigation scrolled={scrolled} />
      <HeroSection />
      <AboutUsSection />
      <OrderSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default LuxuryRestaurant;
