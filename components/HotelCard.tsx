
import React from 'react';
import type { Hotel } from '../types';
import { StarIcon, MapPinIcon } from './Icons';

interface HotelCardProps {
  hotel: Hotel;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row transform hover:scale-105 transition-transform duration-300">
      <img src={hotel.imageUrl} alt={hotel.name} className="w-full md:w-1/3 h-48 md:h-auto object-cover" />
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{hotel.name}</h3>
          <div className="flex items-center text-sm text-gray-500 my-2">
            <MapPinIcon className="w-4 h-4 ml-1 text-gray-400" />
            <span>{hotel.city} - يبعد {hotel.distance} كم عن المركز</span>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-yellow-400">
              {Array.from({ length: hotel.rating }).map((_, i) => (
                <StarIcon key={i} className="w-5 h-5" />
              ))}
            </div>
            <span className="text-gray-600 mr-2 text-sm">({hotel.reviews} تقييم)</span>
          </div>
        </div>
        <div className="flex items-end justify-between mt-4">
          <div>
            <span className="text-sm text-gray-500">ابتداءً من</span>
            <p className="text-2xl font-bold text-blue-600">{hotel.pricePerNight} <span className="text-sm font-normal">ر.س/الليلة</span></p>
          </div>
          <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition duration-300">
            عرض التفاصيل
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
