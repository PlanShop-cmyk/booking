
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterSidebar from './components/FilterSidebar';
import HotelCard from './components/HotelCard';
import AITripPlanner from './components/AITripPlanner';
import { HOTELS_DATA } from './constants';
import type { Hotel, SearchCriteria, Filters } from './types';

const App: React.FC = () => {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    destination: 'مكة المكرمة',
    checkIn: '',
    checkOut: '',
    guests: 2,
  });
  
  const [filters, setFilters] = useState<Filters>({
    priceRange: [100, 2000],
    rating: 0,
    amenities: [],
  });

  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);

  const applyFilters = useCallback(() => {
    let hotels = HOTELS_DATA;

    // Filter by destination from search criteria
    if (searchCriteria.destination) {
      hotels = hotels.filter(hotel => 
        hotel.city.toLowerCase().includes(searchCriteria.destination.toLowerCase())
      );
    }

    // Apply advanced filters
    hotels = hotels.filter(hotel => {
      const priceMatch = hotel.pricePerNight <= filters.priceRange[1];
      const ratingMatch = filters.rating === 0 || hotel.rating >= filters.rating;
      const amenitiesMatch = filters.amenities.every(amenity => hotel.amenities.includes(amenity));
      return priceMatch && ratingMatch && amenitiesMatch;
    });

    setFilteredHotels(hotels);
  }, [searchCriteria.destination, filters]);


  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleSearch = (criteria: SearchCriteria) => {
    setSearchCriteria(criteria);
  };

  const handleFilterChange = <K extends keyof Filters>(filter: K, value: Filters[K]) => {
    setFilters(prev => ({ ...prev, [filter]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        <div className="bg-cover bg-center h-64" style={{ backgroundImage: 'url(https://picsum.photos/seed/banner/1200/400)' }}>
            <div className="bg-black bg-opacity-40 h-full flex items-center justify-center">
                <h2 className="text-4xl text-white font-bold text-center">ابحث عن إقامتك المثالية</h2>
            </div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar onSearch={handleSearch} />
          <AITripPlanner city={searchCriteria.destination} />

          <div className="flex flex-col md:flex-row gap-8">
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
            
            <div className="w-full">
              <h2 className="text-2xl font-bold mb-4">
                {filteredHotels.length} فندق متاح في "{searchCriteria.destination || 'كل الوجهات'}"
              </h2>
              {filteredHotels.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {filteredHotels.map(hotel => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-gray-700">لا توجد نتائج مطابقة</h3>
                    <p className="text-gray-500 mt-2">حاول تغيير معايير البحث أو الفلاتر.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white mt-12 py-8 border-t">
        <div className="container mx-auto text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} فندقي. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
