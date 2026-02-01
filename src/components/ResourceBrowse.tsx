import React, { useContext } from 'react';
import { ChevronLeft, Search, SlidersHorizontal } from 'lucide-react';
import { AppContext } from '../App';

export function ResourceBrowse() {
  const { navigateTo } = useContext(AppContext);

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      <div className="px-4 py-4 flex items-center gap-3">
        <button onClick={() => navigateTo('home')} className="p-2 hover:bg-gray-100 rounded-xl">
          <ChevronLeft className="w-6 h-6 text-[#111827]" />
        </button>
        <h1 className="flex-1 font-semibold text-[#111827]">Browse Resources</h1>
        <button className="p-2 hover:bg-gray-100 rounded-xl">
          <SlidersHorizontal className="w-6 h-6 text-[#111827]" />
        </button>
      </div>
    </div>
  );
}
