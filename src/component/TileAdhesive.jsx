import React from   'react'
import Navbar from './Navbar'
import Products from './Products'
import Contact from './contact'
import Footer from './Footer'
import Productscard from './productscard'
import ScrollToTop from './ScrollToTop'
import Lexusb from '../assets/lexus_b_img.png' 
import Lexusr from '../assets/lexus_r_img.png' 
import Raincoat from '../assets/Dr.Raincoat.png' 
import Royal from '../assets/Royle_img.png' 
import pop from '../assets/Ats.png' 
import primer from '../assets/Ats.png'



const productsData = [
  {
    name: 'Tile Adhesive',
    description: 'High-strength adhesives for fixing all types of tiles on floors and walls. Available in various grades for different applications.',
    image: Lexusb,
    link: '/tileadhesive'
  },
  {
    name: 'Tile Leveler',
    description: 'Achieve a perfectly flat and even tile surface with our easy-to-use tile leveling systems.',
    image: Lexusr,
    link: '/leveler'
  },
  {
    name: 'Grout',
    description: 'Available in various colors and types, our grout provides durable and aesthetic finishing for tile joints.',
    image: Royal,
    link: '/grout'
  },
  {
    name: 'Epoxy',
    description: 'High-performance, chemical-resistant epoxy solutions for industrial and commercial applications.',
    image: Raincoat,
    link: '/epoxy'
  },
  {
    name: 'POP & Putty',
    description: 'Superior quality Plaster of Paris and wall putty for smooth, crack-free surfaces.',
    image: pop,
    link: '/popandputty'
  },
  {
    name: 'Primer',
    description: 'Essential primers that prepare surfaces for painting and increase the life of your finished walls.',
    image: primer,
    link: '/primer'
  }
];



const TileAdhesive = () => {
  return (
    <div>
        <Navbar/>
        <Productscard producttype="Tile Adhesives"  productdata={productsData}/>
        <Contact  BgColor = "gray-600" />
        <Footer/>
        <ScrollToTop/>
    </div>
  )
}

export default TileAdhesive
