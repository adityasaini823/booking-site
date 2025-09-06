import React from 'react';
import Footer from '../components/Footer';
import HeroFilter from '../components/Home/HeroFilter';
import Trips from '../components/Home/Trips';
export default function HomePage() {
  return (
    <div>
      <HeroFilter />
      <Trips />
      <Footer />
    </div>
  );
}