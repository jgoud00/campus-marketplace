import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, MapPin, Heart, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 font-bold text-lg text-white">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold tracking-tight">
                Campus<span className="text-emerald-400">Market</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              The official peer-to-peer student marketplace. Buy, sell, exchange, or give away textbooks, calculators, electronics, cycles, and notes within your college campus safely.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Campus Verified Students Only</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home Marketplace</Link></li>
              <li><Link to="/browse" className="hover:text-emerald-400 transition-colors">Browse All Listings</Link></li>
              <li><Link to="/sell" className="hover:text-emerald-400 transition-colors">Create New Listing</Link></li>
              <li><Link to="/my-listings" className="hover:text-emerald-400 transition-colors">Manage My Items</Link></li>
              <li><Link to="/favorites" className="hover:text-emerald-400 transition-colors">Saved Favorites</Link></li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">Top Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/browse?category=Calculators" className="hover:text-emerald-400 transition-colors">Scientific Calculators</Link></li>
              <li><Link to="/browse?category=Books" className="hover:text-emerald-400 transition-colors">Textbooks & Reference</Link></li>
              <li><Link to="/browse?category=Cycles" className="hover:text-emerald-400 transition-colors">Bicycles & Lockers</Link></li>
              <li><Link to="/browse?category=Electronics" className="hover:text-emerald-400 transition-colors">Electronics & Kits</Link></li>
              <li><Link to="/browse?category=Notes" className="hover:text-emerald-400 transition-colors">Handwritten Notes</Link></li>
            </ul>
          </div>

          {/* Campus Safety Tips */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <h4 className="text-xs font-semibold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              Campus Safety Tips
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Always meet buyers/sellers in public campus spots such as the Central Library, Canteen, or Student Center during daylight hours.
            </p>
            <p className="text-[11px] text-slate-500">
              Verify item condition (e.g. calculator screens, cycle brakes) before completing the exchange.
            </p>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Campus Marketplace — Built for College Hackathon / Team Project</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for students</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
