import Navbar from './Navbar'
import Contact from './contact'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import AtsLogo from '../assets/Ats.png'


const AboutCompany = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 font-[Inter]">
      <script src="https://cdn.tailwindcss.com"></script>

      {/* Main Content Container with new styling */}
      <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-16 max-w-6xl w-full">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-400 mb-4 animate-fadeInUp">
            ATS Trader
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide animate-fadeInUp delay-100">
            Your Premier Wholesaler of Tile Construction Materials
          </p>
        </div>

        {/* Company Overview Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-200 mb-6 border-b-2 border-blue-500 pb-2">
              Our Vision
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              At ATS Trader, our vision is to redefine the wholesale supply chain for the tile and construction industry. We are dedicated to being the leading partner for contractors, builders, and retailers, providing not just products, but solutions that empower successful, long-lasting projects.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              We understand that the foundation of any great structure is built with quality materials. Our mission is to ensure every product we supply, from the adhesive to the grout, meets the highest standards of performance and durability. We aim to be more than a supplier—we are your strategic partner in building excellence.
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
               src={AtsLogo} 
               alt="A blueprint on a construction site." 
               className="rounded-xl shadow-lg w-full h-auto object-cover transform transition-transform duration-300 hover:scale-105"
               onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/800x600/1e293b/e2e8f0?text=Building+Excellence"; }}
            />
          </div>
        </div>

        {/* Our Commitment Section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-200 text-center mb-8">
            Our Commitment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[{ title: 'Quality Assurance', text: 'We source only the finest materials, rigorously tested to ensure they meet and exceed industry standards.', icon: 'M12 4v16m0-12L8 8a4 4 0 00-4 4v0a4 4 0 004 4h0a4 4 0 004-4V8zM12 4l4 4a4 4 0 014 4v0a4 4 0 01-4 4h0a4 4 0 01-4-4V8z' },
              { title: 'Reliable Supply', text: 'Our robust logistics network ensures you get the products you need, on time, every time.', icon: 'M12 8c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 12c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 16c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' },
              { title: 'Expert Support', text: 'Our team of specialists is always ready to provide expert advice and technical support for your projects.', icon: 'M12 11c0-1.657 1.343-3 3-3s3 1.343 3 3v2c0 1.657-1.343 3-3 3h-2c-1.657 0-3-1.343-3-3v-2zM12 11c0-1.657-1.343-3-3-3s-3 1.343-3 3v2c0 1.657 1.343 3 3 3h2c1.657 0 3-1.343 3-3v-2zM12 11c0-1.657-1.343-3-3-3s-3 1.343-3 3v2c0 1.657 1.343 3 3 3h2c1.657 0 3-1.343 3-3v-2z' }
            ].map((item, index) => (
              <div key={index} className="bg-gray-700 rounded-xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="flex justify-center mb-4">
                  <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Products Section - New layout with more visual emphasis */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-200 mb-8">
            Our Extensive Product Range
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {['Tile Adhesive', 'Grout', 'Epoxy', 'Tile Leveler', 'Sparkle', 'Screed', 'Cement', 'Waterproofing'].map((product, index) => (
              <div 
                key={index}
                className="bg-gray-700 rounded-lg p-6 shadow-sm flex flex-col items-center justify-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer border-2 border-gray-700 hover:border-blue-400"
              >
                <span className="text-lg font-semibold text-gray-200">{product}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-400 italic text-sm">
            And a wide variety of other essential materials used in professional tile construction.
          </p>
        </div>
        <Contact border = "rounded-lg" BgColor = "gray-700" />
      </div>
    </div>
  );
};



const AboutUs = () => {
 return (
    <div>
        <Navbar/>
        <AboutCompany/>
        
        <Footer/>
        <ScrollToTop/>
    </div>
  )
}

export default AboutUs
