import React, { useState } from 'react';
import Footer from '../components/Footer';
import HeroFilter from '../components/Home/HeroFilter';
import Trips from '../components/Home/Trips';

export default function HomePage() {
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    date: "",
  });

  const handleSearch = (searchFilters) => {
    console.log('Search filters received:', searchFilters);
    setFilters(searchFilters);
  };

  const clearFilters = () => {
    setFilters({ from: "", to: "", date: "" });
  };

  return (
    <div>
      <HeroFilter onSearch={handleSearch} />
      <Trips filters={filters} onClearFilters={clearFilters} />
      <Footer />
    </div>
  );
}