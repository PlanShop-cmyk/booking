
import React from 'react';
import type { Filters, Amenity } from '../types';
import { WifiIcon, ParkingIcon, BreakfastIcon, ElevatorIcon, HaramNearbyIcon } from './Icons';

interface FilterSidebarProps {
  filters: Filters;
  onFilterChange: <K extends keyof Filters>(filter: K, value: Filters[K]) => void;
}

const AMENITIES_MAP: { id: Amenity; label: string; icon: React.ReactNode }[] = [
    { id: 'wifi', label: 'واي فاي', icon: <WifiIcon className="w-5 h-5 ml-2" /> },
    { id: 'parking', label: 'موقف سيارات', icon: <ParkingIcon className="w-5 h-5 ml-2" /> },
    { id: 'breakfast', label: 'إفطار مجاني', icon: <BreakfastIcon className="w-5 h-5 ml-2" /> },
    { id: 'elevator', label: 'مصعد', icon: <ElevatorIcon className="w-5 h-5 ml-2" /> },
    { id: 'haram_nearby', label: 'قريب من الحرم', icon: <HaramNearbyIcon className="w-5 h-5 ml-2" /> },
];


const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onFilterChange }) => {

    const handleAmenityChange = (amenityId: Amenity) => {
        const newAmenities = filters.amenities.includes(amenityId)
            ? filters.amenities.filter(a => a !== amenityId)
            : [...filters.amenities, amenityId];
        onFilterChange('amenities', newAmenities);
    };

    return (
        <aside className="w-full md:w-1/4 lg:w-1/5 p-4">
            <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
                <h3 className="text-xl font-bold text-gray-800 border-b pb-2">فلترة البحث</h3>

                {/* Price Filter */}
                <div>
                    <h4 className="font-semibold text-gray-700 mb-3">نطاق السعر (لليلة)</h4>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{filters.priceRange[0]} ر.س</span>
                        <span>{filters.priceRange[1]} ر.س</span>
                    </div>
                    <input
                        type="range"
                        min="100"
                        max="2000"
                        step="50"
                        value={filters.priceRange[1]}
                        onChange={(e) => onFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                </div>

                {/* Rating Filter */}
                <div>
                    <h4 className="font-semibold text-gray-700 mb-3">تقييم الفندق</h4>
                    <div className="flex space-x-2 space-x-reverse">
                        {[5, 4, 3, 2, 1].map(star => (
                            <button
                                key={star}
                                onClick={() => onFilterChange('rating', filters.rating === star ? 0 : star)}
                                className={`px-4 py-2 border rounded-md transition ${filters.rating === star ? 'bg-yellow-400 border-yellow-400 text-white' : 'bg-white hover:border-yellow-400'}`}
                            >
                                {star} ★
                            </button>
                        ))}
                    </div>
                </div>

                {/* Amenities Filter */}
                <div>
                    <h4 className="font-semibold text-gray-700 mb-3">الخدمات المتوفرة</h4>
                    <div className="space-y-3">
                        {AMENITIES_MAP.map(({ id, label, icon }) => (
                           <label key={id} className="flex items-center cursor-pointer">
                               <input
                                   type="checkbox"
                                   checked={filters.amenities.includes(id)}
                                   onChange={() => handleAmenityChange(id)}
                                   className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                               />
                               <span className="mr-3 text-gray-600">{label}</span>
                           </label>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default FilterSidebar;
