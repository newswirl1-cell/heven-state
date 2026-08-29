import React, { useState } from 'react';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { 
  X, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Building2, 
  Sparkles, 
  ShieldCheck, 
  Video, 
  UserCheck, 
  MapPin,
  CalendarCheck
} from 'lucide-react';

interface ScheduleTourModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
}

export const ScheduleTourModal: React.FC<ScheduleTourModalProps> = ({
  property,
  isOpen,
  onClose,
  currency,
}) => {
  if (!isOpen || !property) return null;

  const [tourType, setTourType] = useState<'in-person' | 'video' | 'sunset'>('in-person');
  const [selectedDate, setSelectedDate] = useState('Tomorrow (Saturday)');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirmed(true);
  };

  const handleResetAndClose = () => {
    setIsConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-[#0e0e0e] border border-[#262626] rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-[#222222] flex items-center justify-between bg-[#0a0a0a]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#c5a059]/15 text-[#c5a059] border border-[#c5a059]/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif text-white tracking-tight">Schedule Private Showing</h2>
              <p className="text-xs text-neutral-400">Exclusive VIP tour hosted by {property.agent.name}</p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#181818] transition border border-[#282828]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body or Confirmation */}
        {isConfirmed ? (
          <div className="p-8 text-center space-y-6 bg-[#0e0e0e]">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-serif text-white tracking-tight">Showing Request Confirmed!</h3>
              <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto">
                {property.agent.name} has reserved your private showing slot and will connect with gate access instructions shortly.
              </p>
            </div>

            <div className="bg-[#121212] border border-[#222222] rounded-2xl p-4 text-left text-xs space-y-2 text-neutral-300">
              <div className="flex justify-between">
                <span className="text-neutral-400">Property:</span>
                <span className="font-semibold text-white">{property.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Date & Time:</span>
                <span className="font-semibold text-[#c5a059]">{selectedDate} @ {selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Showing Format:</span>
                <span className="font-semibold text-white capitalize">{tourType.replace('-', ' ')} Showing</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Client:</span>
                <span className="font-semibold text-white">{clientName || 'Valued Client'}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full py-3 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl transition shadow-lg shadow-[#c5a059]/15"
            >
              Done & Return to Listings
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[80vh] custom-scroll bg-[#0e0e0e]">
            {/* Property Summary Pill */}
            <div className="flex items-center gap-3 p-3 bg-[#121212] border border-[#222222] rounded-2xl">
              <img
                src={property.images[0]?.url}
                alt={property.title}
                className="w-14 h-14 rounded-xl object-cover border border-[#262626]"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold font-serif text-[#c5a059]">{formatPrice(property.price, currency)}</div>
                <h4 className="text-xs font-semibold text-neutral-100 truncate">{property.title}</h4>
                <p className="text-[11px] text-neutral-400 truncate">{property.address}, {property.city}</p>
              </div>
            </div>

            {/* Tour Type Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Select Tour Experience
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setTourType('in-person')}
                  className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                    tourType === 'in-person'
                      ? 'bg-[#c5a059]/15 border-[#c5a059] text-[#c5a059] font-bold'
                      : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#3a3a3a]'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>In-Person VIP</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTourType('sunset')}
                  className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                    tourType === 'sunset'
                      ? 'bg-[#c5a059]/15 border-[#c5a059] text-[#c5a059] font-bold'
                      : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#3a3a3a]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#c5a059]" />
                  <span>Twilight Sunset</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTourType('video')}
                  className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                    tourType === 'video'
                      ? 'bg-[#c5a059]/15 border-[#c5a059] text-[#c5a059] font-bold'
                      : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#3a3a3a]'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Live 4K Video</span>
                </button>
              </div>
            </div>

            {/* Date & Time Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Preferred Date
                </label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                >
                  <option value="Today (Afternoon)">Today (Afternoon)</option>
                  <option value="Tomorrow (Saturday)">Tomorrow (Saturday)</option>
                  <option value="Sunday (Open Showing)">Sunday (Open Showing)</option>
                  <option value="Next Tuesday">Next Tuesday</option>
                  <option value="Next Thursday">Next Thursday</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Time Slot
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                >
                  <option value="10:00 AM">10:00 AM (Morning)</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="1:30 PM">1:30 PM (Midday)</option>
                  <option value="3:30 PM">3:30 PM</option>
                  <option value="5:30 PM">5:30 PM (Twilight Sunset)</option>
                </select>
              </div>
            </div>

            {/* Client Info Inputs */}
            <div className="space-y-2.5">
              <div>
                <label className="block text-[11px] text-neutral-400 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jonathan Reynolds"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="client@domain.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full py-3 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl shadow-lg shadow-[#c5a059]/15 transition"
            >
              Confirm Private Showing Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
