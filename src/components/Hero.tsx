import { Sparkles, BookOpen, Search } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Explore the Ancient Wisdom of Ayurveda
          </h2>
          <p className="text-xl text-green-700 max-w-3xl mx-auto">
            Discover the healing power of medicinal plants used in Ayurvedic medicine for thousands of years.
            Learn about their properties, uses, and natural habitats through our interactive botanical ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-green-100 hover:border-green-300 transition-colors">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Search className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-green-900 mb-2 text-center">Search & Discover</h3>
            <p className="text-green-700 text-center">
              Find medicinal plants by name and explore their unique properties and benefits.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-green-100 hover:border-green-300 transition-colors">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-green-900 mb-2 text-center">Learn & Understand</h3>
            <p className="text-green-700 text-center">
              Access detailed information about medicinal uses, habitats, and traditional knowledge.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-green-100 hover:border-green-300 transition-colors">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Sparkles className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-green-900 mb-2 text-center">Interactive Experience</h3>
            <p className="text-green-700 text-center">
              Engage with a beautiful, intuitive interface designed for exploration and education.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
