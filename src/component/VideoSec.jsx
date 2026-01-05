import React from 'react';
import { Link } from 'react-router-dom';
import video from '../assets/Tile-Adhesive.mp4'
import logo from '../assets/Ats.png'


const videoSrc = 'https://archive.org/download/CGI3DAnimation_201605/CGI%203D%20Animation%20%285%29.mp4';
const logoSrc = 'https://placehold.co/200x60/E5E7EB/4B5563?text=ATS+Logo';

export default function VideoSection() {
  return (
    <section className="relative min-h-[500px] text-white overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={video}
      >
        Your browser does not support the video tag.
      </video>

      {/* Overlay with Content */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40 flex items-center justify-center">
        <div className="content pb-2 container mx-auto text-center">
          <img
            className="ats-img mx-auto"
            src={logo}
            alt="ATS Trader Logo"
          />
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
          >
            Premium Solutions for Modern Construction
          </h1>
          <p className="mt-4 text-lg sm:text-xl max-w-2xl mx-auto">
            ATS Trader provides a wide range of high-quality
            tile adhesives, grouts, and construction chemicals for all your
            building needs.
          </p>
          <a
            href="#products"
            className="mt-8 inline-block bg-white text-gray-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105"
          >
            Explore Our Products
          </a>
        </div>
      </div>
    </section>
  );
}