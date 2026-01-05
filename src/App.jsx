import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import reactLogo from './assets/AtsFavicon.png'
import viteLogo from './assets/AtsFavicon.png'
import './App.css'
import Home from './component/Home';
import TileAdhesive from './component/TileAdhesive';
import Grout from './component/Grout';
import Epoxy from './component/Epoxy';
import PageNotFound from './component/PageNotFound';
import AboutUs from './component/AboutUs';

function App() {
  return(
  <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path='/tileadhesive' element={<TileAdhesive/>} />
        <Route path='/grout' element={<Grout/>} />
        <Route path='/epoxy' element={<Epoxy/>} />
        <Route path='/notfound' element={<PageNotFound/>} />
        <Route path='/aboutats' element={<AboutUs/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
