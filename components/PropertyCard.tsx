
import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group border border-accent">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {property.type === 'sale' ? 'للبيع' : 'للايجار'}
        </div>
        <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg font-bold text-primary shadow-lg">
          {property.price}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2 line-clamp-1">{property.title}</h3>
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {property.location}
        </p>
        
        <div className="flex justify-between items-center py-4 border-y border-accent mb-4">
          <div className="flex flex-col items-center">
            <span className="text-secondary font-bold">{property.beds}</span>
            <span className="text-xs text-gray-400">غرف نوم</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-secondary font-bold">{property.baths}</span>
            <span className="text-xs text-gray-400">حمامات</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-secondary font-bold">{property.area}م²</span>
            <span className="text-xs text-gray-400">المساحة</span>
          </div>
        </div>
        
        <button 
          onClick={() => onViewDetails(property.id)}
          className="w-full py-3 bg-accent text-primary font-bold rounded-lg group-hover:bg-primary group-hover:text-white transition-all"
        >
          عرض التفاصيل
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;
