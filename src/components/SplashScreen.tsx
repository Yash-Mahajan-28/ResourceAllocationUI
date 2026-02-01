import React from 'react';
import { Building2 } from 'lucide-react';

export function SplashScreen() {
  return (
    <div className="h-full w-full bg-gradient-to-br from-[#0F766E] via-[#14B8A6] to-[#2DD4BF] flex flex-col items-center justify-center relative">
      {/* Logo */}
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
          <Building2 className="w-12 h-12 text-white" strokeWidth={2} />
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight">ResourceHub</h1>
        <p className="text-white/90 text-sm tracking-wide">Smart Booking. Zero Clashes.</p>
      </div>

      {/* Loading Indicator */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-48">
        <div className="h-1 bg-white/30 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full animate-loading-bar" />
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes loading-bar {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-loading-bar {
          animation: loading-bar 2s ease-in-out;
        }
      `}</style>
    </div>
  );
}
