import { useState } from 'react';
import { MapPin, Search, TrendingUp, X } from 'lucide-react';

interface City {
  id: string;
  name: string;
  state: string;
  isPopular?: boolean;
}

const cities: City[] = [
  { id: 'bangalore', name: 'Bangalore', state: 'Karnataka', isPopular: true },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', isPopular: true },
  { id: 'delhi', name: 'Delhi', state: 'Delhi NCR', isPopular: true },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', isPopular: true },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', isPopular: true },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', isPopular: true },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', isPopular: true },
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', isPopular: true },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan' },
  { id: 'surat', name: 'Surat', state: 'Gujarat' },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh' },
  { id: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh' },
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra' },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh' },
  { id: 'thane', name: 'Thane', state: 'Maharashtra' },
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh' },
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh' },
  { id: 'vadodara', name: 'Vadodara', state: 'Gujarat' },
  { id: 'ghaziabad', name: 'Ghaziabad', state: 'Uttar Pradesh' },
  { id: 'ludhiana', name: 'Ludhiana', state: 'Punjab' },
  { id: 'agra', name: 'Agra', state: 'Uttar Pradesh' },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra' },
  { id: 'faridabad', name: 'Faridabad', state: 'Haryana' },
  { id: 'meerut', name: 'Meerut', state: 'Uttar Pradesh' },
  { id: 'rajkot', name: 'Rajkot', state: 'Gujarat' },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh' },
  { id: 'srinagar', name: 'Srinagar', state: 'Jammu and Kashmir' },
  { id: 'amritsar', name: 'Amritsar', state: 'Punjab' },
  { id: 'allahabad', name: 'Prayagraj', state: 'Uttar Pradesh' },
  { id: 'ranchi', name: 'Ranchi', state: 'Jharkhand' },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu' },
  { id: 'kochi', name: 'Kochi', state: 'Kerala' },
  { id: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh' },
  { id: 'guwahati', name: 'Guwahati', state: 'Assam' },
  { id: 'mysore', name: 'Mysore', state: 'Karnataka' },
  { id: 'dehradun', name: 'Dehradun', state: 'Uttarakhand' },
];

interface CitySelectionProps {
  isOpen?: boolean;
  onCitySelect: (city: string) => void;
  onClose?: () => void;
  allowClose?: boolean;
  currentCity?: string;
}

export function CitySelection({ isOpen = true, onCitySelect, onClose, allowClose = false, currentCity }: CitySelectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const popularCities = cities.filter(city => city.isPopular);
  const filteredCities = searchQuery
    ? cities.filter(city => 
        city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.state.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleCitySelect = (city: City) => {
    onCitySelect(city.name);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Select Your City</h2>
            <p className="text-sm text-gray-500 mt-1">Find sports venues, games & trainers near you</p>
          </div>
          {allowClose && onClose && (
            <button
              onClick={onClose}
              className="size-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500"
            >
              <X className="size-5" />
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for your city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Cities List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {searchQuery ? (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Search Results
              </h3>
              {filteredCities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredCities.map((city) => (
                    <button
                      key={city.id}
                      onClick={() => handleCitySelect(city)}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                        currentCity === city.name
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="size-10 flex items-center justify-center bg-blue-100 rounded-full flex-shrink-0">
                        <MapPin className="size-5 text-blue-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-gray-900">{city.name}</p>
                        <p className="text-xs text-gray-500">{city.state}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No cities found matching "{searchQuery}"</p>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="size-4 text-blue-600" />
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Popular Cities
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {popularCities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => handleCitySelect(city)}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                      currentCity === city.name
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="size-10 flex items-center justify-center bg-blue-100 rounded-full flex-shrink-0">
                      <MapPin className="size-5 text-blue-600" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-gray-900">{city.name}</p>
                      <p className="text-xs text-gray-500">{city.state}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Note */}
        {!allowClose && (
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Select a city to continue. You can change it later from settings.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}