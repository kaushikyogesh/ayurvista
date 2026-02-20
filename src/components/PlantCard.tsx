import { Plant } from '../lib/supabase';
import { Leaf } from 'lucide-react';

interface PlantCardProps {
  plant: Plant;
  onClick: () => void;
}

export default function PlantCard({ plant, onClick }: PlantCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-green-400"
    >
      <div className="relative h-56 overflow-hidden bg-green-50">
        <img
          src={plant.image_url}
          alt={plant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 rounded-full flex items-center space-x-1">
          <Leaf className="w-4 h-4" />
          <span className="text-sm font-medium">Ayurvedic</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-green-900 mb-2">{plant.name}</h3>
        <p className="text-sm text-green-600 italic mb-3">{plant.scientific_name}</p>
        <p className="text-gray-700 line-clamp-3">{plant.description}</p>
        <button className="mt-4 text-green-600 font-semibold hover:text-green-700 transition-colors">
          Learn More →
        </button>
      </div>
    </div>
  );
}
