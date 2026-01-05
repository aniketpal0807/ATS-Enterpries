import React from 'react';
import { Link } from 'react-router-dom';
import Productscard from './productscard';
import adhesive from '../assets/adhesive.png' 
import leveler from '../assets/Ats.png' 
import grout from '../assets/Grout.png' 
import epoxy from '../assets/EpoxyRP.jpg' 
import pop from '../assets/Ats.png' 
import primer from '../assets/Ats.png' 

// Defines the data for each product card to make the component reusable and scalable.
const productsData = [
  {
    name: 'Tile Adhesive',
    description: 'High-strength adhesives for fixing all types of tiles on floors and walls. Available in various grades for different applications.',
    image: adhesive,
    link: '/tileadhesive'
  },
  {
    name: 'Grout',
    description: 'Available in various colors and types, our grout provides durable and aesthetic finishing for tile joints.',
    image: grout,
    link: '/grout'
  },
  {
    name: 'Epoxy',
    description: 'High-performance, chemical-resistant epoxy solutions for industrial and commercial applications.',
    image: epoxy,
    link: '/epoxy'
  },
  
];

export default function Products() {
  return (
    <Productscard producttype="Our Products"  productdata={productsData}/>
  );
};

