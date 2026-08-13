import React, { useState } from 'react';
import { X, Send, Phone, MessageSquare, Mail, CheckCircle2 } from 'lucide-react';
import { Listing } from '../types/listing';
import { useMarketplace } from '../context/MarketplaceContext';

interface ContactSellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing;
}

export const ContactSellerModal: React.FC<ContactSellerModalProps> = ({
  isOpen,
  onClose,
  listing
}) => {
  const { addToast } = useMarketplace();
  const sellerName = listing?.seller?.name || 'Seller';
  const sellerAvatar = listing?.seller?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
  const itemTitle = listing?.title || 'Campus Item';
  const itemLocation = listing?.location || 'Main Campus';

  const [message, setMessage] = useState(
    `Hi ${sellerName}, I am interested in your listing "${itemTitle}". Is it still available to meet at ${itemLocation}?`
  );
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    addToast(`Message sent to ${sellerName}!`, 'success');
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {sent ? (
          <div className="py-8 flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Message Delivered!</h3>
            <p className="text-sm text-slate-500 max-w-xs">
              {sellerName} has been notified. They typically respond within {listing?.seller?.responseRate || 'a few minutes'}.
            </p>
          </div>
        ) : (
          <div>
            {/* Header Seller Info */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100 mb-5">
              <img
                src={sellerAvatar}
                alt={sellerName}
                className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
              />
              <div>
                <h3 className="font-bold text-slate-900 text-base">{sellerName}</h3>
                <p className="text-xs text-slate-500">
                  {listing?.seller?.department || 'Student'} • {listing?.seller?.campus || 'Main Campus'}
                </p>
                <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                  ⚡ Avg Response Time: {listing?.seller?.responseRate || '15 mins'}
                </p>
              </div>
            </div>

            {/* Direct Contact Options */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Hi, I'm interested in your Campus Marketplace item: ${itemTitle}`)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-2xl border border-emerald-200 text-xs font-bold transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Chat</span>
              </a>

              <button
                onClick={() => {
                  addToast(`Seller's Campus Contact Phone: +91 98765 43210`, 'info');
                }}
                className="flex items-center justify-center gap-2 p-3 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-2xl border border-sky-200 text-xs font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-600" />
                <span>Call Seller</span>
              </button>
            </div>

            {/* In-App Direct Message Form */}
            <form onSubmit={handleSubmitMessage} className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Send In-App Campus Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="Type your message to the seller..."
                required
              />

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-md transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

