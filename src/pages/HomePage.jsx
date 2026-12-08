import React from 'react'
import Hero from '../components/Hero'
import Organizeyourtrip from '../components/Organizeyourtrip'
import Packages from '../components/Packages'
import Accommodation from '../components/Accommodation'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import WhyChooseUs from '../components/WhyChooseUs'
import Enquiry from '../components/Enquiry'
import FAQ from '../components/FAQ'

const HomePage = () => {
  return (
    <>
    
    <Hero/>
    <Organizeyourtrip/>
    
    <Packages/>
    <WhyChooseUs/>
     <Gallery/>
    <Accommodation/>
    <Testimonials/>
    <FAQ/>
    <Enquiry/>
    
    </>
  )
}

export default HomePage