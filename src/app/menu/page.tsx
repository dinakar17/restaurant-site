"use client";

import Image from "next/image";
import React from "react";
import HTMLFlipBook from "react-pageflip";

const PageFlipGallery = () => {
  const images = [
    {
      url: "/menu/1.webp",
      title: "Mountain Landscape",
      description:
        "Breathtaking view of snow-capped mountains rising majestically into the cloudy sky.",
    },
    {
      url: "/menu/2.webp",
      title: "Forest Path",
      description:
        "A serene walk through ancient woods where sunlight filters through the canopy.",
    },
    {
      url: "/menu/3.webp",
      title: "Ocean Waves",
      description:
        "Powerful waves crashing against rocky shores in a display of nature's raw power.",
    },
    {
      url: "/menu/4.webp",
      title: "Desert Dunes",
      description:
        "Golden sand dunes sculpted by wind, glowing warm in the evening light.",
    },
    {
      url: "/menu/5.webp",
      title: "Misty Lake",
      description:
        "Tranquil lake surrounded by morning mist, creating a dreamlike atmosphere.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 overflow-hidden">
      <div className="flex justify-center items-center w-full">
        {/* @ts-expect-error fix this error later */}
        <HTMLFlipBook
          width={500}
          height={600}
          maxShadowOpacity={0.5}
          drawShadow={true}
          showCover={true}
          size="fixed"
        >
          {/* Cover Page */}
          <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-md shadow-lg border-2 border-orange-500/40">
            <div className="w-full h-full flex flex-col justify-center items-center p-8 text-center text-white">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-8 w-8 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2m0 0c-3.866 0-7 2.239-7 5v2c0 2.761 3.134 5 7 5s7-2.239 7-5V10c0-2.761-3.134-5-7-5zm0 0V3m0 16v2m-4-2a4 4 0 008 0"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-extrabold mb-2 drop-shadow-md bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent tracking-wide">
                KRISHNA VEG MENU
              </h1>
              <div className="text-sm text-orange-100/80 tracking-widest mb-2 font-light">
                PURE VEGETARIAN RESTAURANT
              </div>
              <p className="text-lg opacity-90 font-light mb-2">
                Explore our delicious selection of authentic vegetarian dishes
              </p>
              <div className="text-xs text-orange-200/70 mt-2">
                Plot No 166, Sector 25, Nigdi, Pune - 411044
              </div>
            </div>
          </div>

          {/* Image Pages */}
          {images.map((image, index) => (
            <div key={index} className="w-[370px] h-[500px] relative">
              <Image
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover"
                loading="lazy"
                width={400}
                height={400}
              />
            </div>
          ))}
        </HTMLFlipBook>
      </div>
    </div>
  );
};

export default PageFlipGallery;
