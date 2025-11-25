
import './App.css'
import CTASection from './components/CTASection'
import FAQ from './components/Faqs'
import Features from './components/Features'
import Footer from './components/Footer'
import Hero from "./components/Hero"
import MoreSection from './components/More'
import Navigation from './components/NavBar'
import Interactive from './components/Paralax'
import AboutSection from './components/Problem'
import AnimationScroll from './components/ui/ScrollAnimation'
import HowItWorks from './components/Works'
import Contact from './components/Contact'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom'




function App() {


  
    return (
  
      <Router>
        <Navigation />
  
        <Routes>
  
          <Route
            path="/"
            element={
              <>
                <Hero />
                <AnimationScroll />
                <AboutSection />
                <CTASection />
                <HowItWorks />
                <Interactive />
                <FAQ/>
                {/* <MoreSection /> */}
                <Contact/>
                <Footer />
                
              </>
            }
          />
  
          <Route path="/tools" element={<Features />} />
  
        </Routes>
      </Router>
    );
  }
  
export default App
