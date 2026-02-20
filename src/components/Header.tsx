import { Leaf } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-green-700 to-emerald-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Leaf className="w-8 h-8" />
            <div>
              <h1 className="text-3xl font-bold">AyurVista</h1>
              <p className="text-green-100 text-sm">Virtual Botanical Ecosystem</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
