import React from 'react';
import { Seller } from '../types/listing';
import { Star, ShieldCheck, MapPin, MessageSquare, Handshake, Edit, Trash2 } from 'lucide-react';

interface SellerCardProps {
  seller: Seller;
  isOwner?: boolean;
  onContact?: () => void;
  onMakeOffer?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const SellerCard: React.FC<SellerCardProps> = ({ 
  seller, 
  isOwner, 
  onContact, 
  onMakeOffer, 
  onEdit, 
  onDelete 
}) => {
  const name = seller?.name || 'Campus Student';
  const avatar = seller?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
  const department = seller?.department || 'Engineering';
  const year = seller?.year || 'Student';
  const rating = seller?.rating || 5.0;
  const joinedDate = seller?.joinedDate || 'Recently';
  const campus = seller?.campus || 'Main Campus';
  const responseRate = seller?.responseRate || 'Under 15 mins';

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Seller Information
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          Verified Student
        </span>
      </div>

      <div className="flex items-start gap-3.5">
        <img
          src={avatar}
          alt={name}
          className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-100 shadow-sm shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-slate-900 text-base truncate">{name}</h4>
          <p className="text-xs text-slate-500 font-medium truncate">
            {department} • {year}
          </p>
          <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-600">
            <span className="flex items-center gap-0.5 font-bold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {rating}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">Joined {joinedDate}</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-3 rounded-2xl text-xs space-y-1.5">
        <div className="flex items-center justify-between text-slate-600">
          <span className="font-medium">Primary Campus:</span>
          <span className="font-bold text-slate-800 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-emerald-600" />
            {campus}
          </span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span className="font-medium">Avg Response Time:</span>
          <span className="font-bold text-emerald-600">{responseRate}</span>
        </div>
      </div>

      {/* Contact CTAs */}
      <div className="space-y-2 pt-1">
        {isOwner ? (
          <>
            <button
              onClick={onEdit}
              type="button"
              className="w-full py-3 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Listing</span>
            </button>
            <button
              onClick={onDelete}
              type="button"
              className="w-full py-2.5 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 border border-rose-200 dark:border-rose-500/30"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Listing</span>
            </button>
          </>
        ) : (
          <>
            {onContact && (
              <button
                onClick={onContact}
                type="button"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact Seller</span>
              </button>
            )}

            {onMakeOffer && (
              <button
                onClick={onMakeOffer}
                type="button"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Handshake className="w-4 h-4 text-emerald-400" />
                <span>Make Offer / Exchange</span>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

