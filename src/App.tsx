import { useState, useEffect } from 'react';
import { supabase, Plant } from './lib/supabase';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import PlantCard from './components/PlantCard';
import PlantDetail from './components/PlantDetail';
import { Loader2 } from 'lucide-react';

function App() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [filteredPlants, setFilteredPlants] = useState<Plant[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlants();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPlants(plants);
    } else {
      const filtered = plants.filter(
        (plant) =>
          plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          plant.scientific_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPlants(filtered);
    }
  }, [searchTerm, plants]);

  async function fetchPlants() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('plants')
        .select('*')
        .order('name');

      if (error) throw error;

      setPlants(data || []);
      setFilteredPlants(data || []);
    } catch (error) {
      console.error('Error fetching plants:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header />
      <Hero />

      <section className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-green-900 text-center mb-2">
            Explore Medicinal Plants
          </h2>
          <p className="text-green-700 text-center mb-8">
            Click on any plant to learn more about its properties and uses
          </p>
        </div>

        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-green-600 animate-spin" />
          </div>
        ) : filteredPlants.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">
              {searchTerm
                ? `No plants found matching "${searchTerm}"`
                : 'No plants available'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlants.map((plant) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onClick={() => setSelectedPlant(plant)}
              />
            ))}
          </div>
        )}
      </section>

      {selectedPlant && (
        <PlantDetail
          plant={selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}

      <footer className="bg-green-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-green-100">
            AyurVista - Exploring the ancient wisdom of Ayurvedic medicine
          </p>
          <p className="text-green-200 text-sm mt-2">
            Educational platform for learning about medicinal plants
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
