import React, { useState, useContext } from 'react';
import { Search, ChevronRight, Building2, MapPin } from 'lucide-react';
import { AppContext } from '../App';

const organisations = [
  {
    id: 1,
    name: 'Stanford University',
    address: 'Stanford, California',
    logo: '🎓',
  },
  {
    id: 2,
    name: 'Tech Corp Inc.',
    address: 'San Francisco, CA',
    logo: '🏢',
  },
  {
    id: 3,
    name: 'MIT Campus',
    address: 'Cambridge, Massachusetts',
    logo: '🔬',
  },
  {
    id: 4,
    name: 'Google Headquarters',
    address: 'Mountain View, CA',
    logo: '🔷',
  },
  {
    id: 5,
    name: 'Harvard Business School',
    address: 'Boston, Massachusetts',
    logo: '📚',
  },
];

export function OrganisationSelection() {
  const [searchQuery, setSearchQuery] = useState('');
  const { navigateTo, userRole } = useContext(AppContext);

  const filteredOrgs = organisations.filter((org) =>
    org.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectOrganisation = () => {
    if (userRole === 'admin') {
      navigateTo('admin-dashboard');
    } else {
      navigateTo('home');
    }
  };

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-6">
        <h1 className="text-2xl font-semibold text-[#111827] mb-2">Select Organisation</h1>
        <p className="text-sm text-[#6B7280]">Choose your organisation to continue</p>
      </div>

      {/* Search Bar */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search organisation..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Organisation List */}
      <div className="flex-1 px-4 overflow-y-auto">
        <div className="space-y-3 pb-4">
          {filteredOrgs.map((org) => (
            <button
              key={org.id}
              onClick={handleSelectOrganisation}
              className="w-full bg-white rounded-2xl p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.08)] hover:shadow-lg active:scale-[0.98] transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                {org.logo}
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-[#111827] mb-0.5">{org.name}</h3>
                <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{org.address}</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#9CA3AF] flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Request New Organisation */}
      <div className="px-4 py-6 border-t border-gray-200">
        <button className="text-[#0F766E] font-medium hover:underline flex items-center justify-center gap-2 w-full">
          <Building2 className="w-5 h-5" />
          Request New Organisation
        </button>
      </div>
    </div>
  );
}
