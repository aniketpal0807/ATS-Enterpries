import Navbar from "./Navbar.jsx";
import VideoSection from "./VideoSec.jsx";
import Uses from "./Uses.jsx";
import Commitment from "./Commitment.jsx";
import Products from "./Products.jsx";
import Contact from "./contact.jsx";
import Footer from "./Footer.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import TestimonialSection from "./reviews.jsx";

const Home = () => {
  return (
    <div>
      <Navbar />
      <VideoSection />
      <Uses />
      <Commitment />
      <Products />
      <TestimonialSection/>
      <Contact  BgColor = "gray-600" />
      <Footer />
      <ScrollToTop />

    </div>
  );
};

export default Home;
