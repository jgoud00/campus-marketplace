import React, { useState } from 'react';
import { X, Handshake, CheckCircle2, IndianRupee, RefreshCw } from 'lucide-react';
import { Listing } from '../types/listing';
import { useMarketplace } from '../context/MarketplaceContext';

interface MakeOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing;
}

export const MakeOfferModal: React.FC<MakeOfferModalProps> = ({
  isOpen,
  onClose,
  listing
}) => {
  const { addToast } = useMarketplace();
  const sellerName = listing?.seller?.name || 'Seller';
  const itemTitle = listing?.title || 'Campus Item';
  const itemPrice = typeof listing?.price === 'number' ? listing.price : (Number(listing?.price) || 0);

  const [offerType, setOfferType] = useState<'price' | 'exchange'>('price');
  const [offeredPrice, setOfferedPrice] = useState(
    itemPrice > 0 ? Math.round(itemPrice * 0.85).toString() : '0'
  );
  const [exchangeItem, setExchangeItem] = useState('');
  const [note, setNote] = useState('Can meet near the Central Library or Canteen today!');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addToast('Your offer has been submitted to the seller!', 'success');
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Offer Sent!</h3>
            <p className="text-sm text-slate-500 max-w-xs">
              {sellerName} will review your offer. You will be notified when they accept or counter.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Handshake className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-bold text-slate-900">Make an Offer</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Item: <strong className="text-slate-800">{itemTitle}</strong> (Listed: ₹{itemPrice})
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Offer Type Tabs */}
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setOfferType('price')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    offerType === 'price' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <IndianRupee className="w-3.5 h-3.5" />
                  <span>Price Bargain</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOfferType('exchange')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    offerType === 'exchange' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Item Exchange</span>
                </button>
              </div>

              {offerType === 'price' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Offered Price (₹)
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 font-extrabold text-slate-400">₹</span>
                    <input
                      type="number"
                      value={offeredPrice}
                      onChange={(e) => setOfferedPrice(e.target.value)}
                      min={0}
                      className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base font-black text-slate-900 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    What item do you want to exchange?
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mechanical Keyboard or Logitech Wireless Mouse"
                    value={exchangeItem}
                    onChange={(e) => setExchangeItem(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              )}

              {/* Note / Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Message / Meetup Spot Proposal
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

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
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-colors"
                >
                  Submit Offer
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

