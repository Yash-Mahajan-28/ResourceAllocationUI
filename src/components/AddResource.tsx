import React, { useState, useContext } from 'react';
import { ChevronLeft, Upload, Users, MapPin, Clock, FileText } from 'lucide-react';
import { AppContext } from '../App';

const categories = ['Hall', 'Turf', 'Lab', 'Meeting', 'Auditorium'];
const facilities = ['WiFi', 'Projector', 'AC', 'Whiteboard', 'Audio System', 'Parking'];

export function AddResource() {
  const { navigateTo } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    capacity: 1,
    location: '',
    facilities: [] as string[],
    rules: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('manage-resources');
  };

  const toggleFacility = (facility: string) => {
    setFormData({
      ...formData,
      facilities: formData.facilities.includes(facility)
        ? formData.facilities.filter((f) => f !== facility)
        : [...formData.facilities, facility],
    });
  };

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 bg-white shadow-sm flex items-center gap-3">
        <button
          onClick={() => navigateTo('admin-dashboard')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-[#111827]" />
        </button>
        <h1 className="flex-1 font-semibold text-[#111827]">Add New Resource</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 pt-6 space-y-5">
          {/* Upload Image */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Resource Images</label>
            <button
              type="button"
              className="w-full h-40 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-[#0F766E] hover:bg-[#F0FDFA] transition-all"
            >
              <Upload className="w-8 h-8 text-[#9CA3AF]" />
              <span className="text-sm text-[#6B7280]">Upload images</span>
            </button>
          </div>

          {/* Resource Name */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Resource Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Conference Hall A"
              className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all appearance-none"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Capacity */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Capacity</label>
            <div className="flex items-center gap-4 px-4 py-4 bg-white border border-gray-200 rounded-xl">
              <Users className="w-5 h-5 text-[#9CA3AF]" />
              <button
                type="button"
                onClick={() => setFormData({ ...formData, capacity: Math.max(1, formData.capacity - 5) })}
                className="w-10 h-10 bg-[#F3F4F6] rounded-xl text-[#111827] font-semibold hover:bg-gray-200 active:scale-95 transition-all"
              >
                -
              </button>
              <span className="flex-1 text-center font-semibold text-[#111827]">{formData.capacity}</span>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, capacity: formData.capacity + 5 })}
                className="w-10 h-10 bg-[#F3F4F6] rounded-xl text-[#111827] font-semibold hover:bg-gray-200 active:scale-95 transition-all"
              >
                +
              </button>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Block A, Floor 3"
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          {/* Facilities */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Facilities</label>
            <div className="grid grid-cols-2 gap-2">
              {facilities.map((facility) => (
                <button
                  key={facility}
                  type="button"
                  onClick={() => toggleFacility(facility)}
                  className={`py-3 px-4 rounded-xl font-medium text-sm transition-all ${
                    formData.facilities.includes(facility)
                      ? 'bg-[#0F766E] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-[#6B7280] hover:border-[#0F766E]'
                  }`}
                >
                  {facility}
                </button>
              ))}
            </div>
          </div>

          {/* Rules */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Booking Rules</label>
            <textarea
              value={formData.rules}
              onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
              placeholder="Enter booking rules and guidelines..."
              rows={4}
              className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all resize-none"
            />
          </div>
        </div>
      </form>

      {/* Bottom Sticky Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <button
          onClick={handleSubmit}
          className="w-full py-4 bg-[#0F766E] text-white rounded-[14px] font-medium hover:bg-[#0d6860] active:scale-[0.98] transition-all shadow-md"
        >
          Save Resource
        </button>
      </div>
    </div>
  );
}
