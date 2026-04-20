import './App.css'
import Header from './components/Header';
import Hero from './components/Sections/Hero';
import Service from './components/Sections/Service';
import About from './components/Sections/About';
import Features from './components/Sections/Features';
import Partners from './components/Sections/Partners';
import Testimonials from './components/Sections/Testimonials';
import Contact from './components/Sections/Contact';
import Footer from './components/Sections/Footer';
import Modal from './components/Modal';
import "./App.css";   

import { useCallback, useRef, useState} from 'react';


function App() {
  const heroRef = useRef(null);
  const serviceRef = useRef(null);
  const aboutRef = useRef(null);
  const featuresRef = useRef(null);
  const partnersRef = useRef(null);
  const testimonialsRef = useRef(null);
  const contactRef = useRef(null);

  const ScrollTo = useCallback((ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);


  const [modal, setModal] = useState({
    open:false,
    title:"",
    url:""
  });

  const openModal = (title, url) => {
    setModal({ open: true, title, url });
  }

const closeModal = () => {
  setModal({ open: false, title: "", url: "" });
} 

  return (
    <>
    <Header ScrollTo={ScrollTo} refs={{ heroRef, serviceRef, aboutRef, featuresRef, partnersRef, testimonialsRef, contactRef }}/>
    <Hero ref={heroRef}/>
    <Service  ref={serviceRef}/>
    <About ref={aboutRef}/>
    <Features ref={featuresRef}/>
    <Partners ref={partnersRef}/>
    <Testimonials ref={testimonialsRef}/>
    <Contact ref={contactRef}/>
    <Footer openModal={openModal}/>
    <Modal isOpen={modal.open} 
    title={modal.title} 
    url={modal.url} onClose={closeModal}/>



    </>
  )
}

export default App
