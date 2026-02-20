import { Search } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export default function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  return (
    <div className="max-w-2xl mx-auto mb-8">
      <div className="relative">
        <input
          type="text"
          placeholder="Search for medicinal plants..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-6 py-4 pl-14 text-lg border-2 border-green-300 rounded-full focus:outline-none focus:border-green-500 shadow-md"
        />
        <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-green-500 w-6 h-6" />
      </div>
    </div>
  );
}
