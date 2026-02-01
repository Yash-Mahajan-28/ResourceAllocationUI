import React, { useState, useContext } from 'react';
import { Search, Menu, Bell, Home, Calendar, User, Heart, Users, MapPin } from 'lucide-react';
import { AppContext } from '../App';
import { BottomNavigation } from './BottomNavigation';

const categories = ['All', 'Hall', 'Turf', 'Lab', 'Meeting', 'Auditorium'];

const resources = [
  {
    id: 1,
    name: 'Conference Hall A',
    category: 'Hall',
    capacity: 150,
    image: 'conference hall interior',
    available: true,
    location: 'Block A, Floor 3',
  },
  {
    id: 2,
    name: 'Sports Turf',
    category: 'Turf',
    capacity: 50,
    image: 'sports turf field',
    available: true,
    location: 'Sports Complex',
  },
  {
    id: 3,
    name: 'Computer Lab 1',
    category: 'Lab',
    capacity: 60,
    image: 'computer lab classroom',
    available: false,
    location: 'IT Block, Floor 2',
  },
  {
    id: 4,
    name: 'Meeting Room B2',
    category: 'Meeting',
    capacity: 12,
    image: 'modern meeting room',
    available: true,
    location: 'Admin Block',
  },
  {
    id: 5,
    name: 'Main Auditorium',
    category: 'Auditorium',
    capacity: 500,
    image: 'large auditorium stage',
    available: true,
    location: 'Central Building',
  },
  {
    id: 6,
    name: 'Physics Lab',
    category: 'Lab',
    capacity: 40,
    image: 'science laboratory',
    available: true,
    location: 'Science Block',
  },
];

export function UserHomeDashboard() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { navigateTo, setSelectedResource } = useContext(AppContext);

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
    const matchesSearch = resource.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleResourceClick = (resource: any) => {
    setSelectedResource(resource);
    navigateTo('resource-details');
  };

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Top Bar */}
      <div className="px-4 py-4 bg-white shadow-sm flex items-center justify-between">
        <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <Menu className="w-6 h-6 text-[#111827]" />
        </button>
        <h1 className="font-semibold text-[#111827]">ResourceHub</h1>
        <button
          onClick={() => navigateTo('notifications')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors relative"
        >
          <Bell className="w-6 h-6 text-[#111827]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-4 pt-4 pb-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resources..."
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Category Chips */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-[#0F766E] text-white shadow-md'
                  : 'bg-white text-[#6B7280] border border-gray-200 hover:border-[#0F766E]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="flex-1 px-4 overflow-y-auto pb-24">
        <div className="grid grid-cols-2 gap-3">
          {filteredResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              onClick={() => handleResourceClick(resource)}
            />
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentScreen="home" />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

function ResourceCard({ resource, onClick }: { resource: any; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-[0px_4px_12px_rgba(0,0,0,0.08)] hover:shadow-lg active:scale-[0.98] transition-all"
    >
      <div className="relative h-32 bg-gradient-to-br from-[#0F766E]/20 to-[#2DD4BF]/20 flex items-center justify-center">
        <div className="text-4xl">
          {resource.category === 'Hall' && '🏛️'}
          {resource.category === 'Turf' && '⚽'}
          {resource.category === 'Lab' && '🔬'}
          {resource.category === 'Meeting' && '💼'}
          {resource.category === 'Auditorium' && '🎭'}
        </div>
        <button className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full">
          <Heart className="w-4 h-4 text-[#6B7280]" />
        </button>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-[#111827] text-sm mb-1 line-clamp-1">{resource.name}</h3>
        <div className="flex items-center gap-1 text-xs text-[#6B7280] mb-2">
          <Users className="w-3.5 h-3.5" />
          <span>{resource.capacity} people</span>
        </div>
        <div className="flex items-center justify-between">
          <span
            className={`px-2 py-1 rounded-lg text-xs font-medium ${
              resource.available
                ? 'bg-[#D1FAE5] text-[#065F46]'
                : 'bg-[#FEE2E2] text-[#991B1B]'
            }`}
          >
            {resource.available ? 'Available' : 'Booked'}
          </span>
        </div>
      </div>
    </button>
  );
}
