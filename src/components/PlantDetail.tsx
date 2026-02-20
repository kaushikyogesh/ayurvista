import { Plant } from '../lib/supabase';
import { X, MapPin, Pill, Sprout } from 'lucide-react';

interface PlantDetailProps {
  plant: Plant;
  onClose: () => void;
}

export default function PlantDetail({ plant, onClose }: PlantDetailProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-green-100 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-green-900">{plant.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-green-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-green-700" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <img
              src={plant.image_url}
              alt={plant.name}
              className="w-full h-96 object-cover rounded-lg shadow-md"
            />
          </div>

          <div className="mb-6">
            <p className="text-lg text-green-600 italic mb-4">
              Scientific Name: {plant.scientific_name}
            </p>
          </div>

          <div className="mb-6">
            <div className="flex items-center mb-3">
              <Sprout className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="text-xl font-bold text-green-900">Description</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{plant.description}</p>
          </div>

          <div className="mb-6">
            <div className="flex items-center mb-3">
              <Pill className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="text-xl font-bold text-green-900">Medicinal Uses</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{plant.medicinal_uses}</p>
          </div>

          <div className="mb-6">
            <div className="flex items-center mb-3">
              <MapPin className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="text-xl font-bold text-green-900">Habitat</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{plant.habitat}</p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              <strong>Note:</strong> The information provided is for educational purposes only.
              Please consult with a qualified healthcare professional before using any medicinal plants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
