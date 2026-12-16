'use client';

import { useState, useMemo } from 'react';
import { createManualLeadAction } from '@/app/actions/crm';
import {
    CHAUFFEUR_HOUR_OPTIONS,
    CHAUFFEUR_STOP_TIME_OPTIONS,
    MAX_CHAUFFEUR_STOPS,
    chauffeurDropoff,
    chauffeurHoursLabel,
    chauffeurServiceType,
    composeChauffeurSummary,
    normaliseChauffeurStops,
    type ChauffeurStop,
} from '@/lib/leads/chauffeur';

interface AddLeadModalProps {
    isOpen: boolean;
    onClose: () => void;
    existingBookings: any[];
    onLeadCreated: (newLead: any) => void;
    onViewExistingLead: (lead: any) => void;
}

export default function AddLeadModal({
    isOpen,
    onClose,
    existingBookings,
    onLeadCreated,
    onViewExistingLead,
}: AddLeadModalProps) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [pickupLocation, setPickupLocation] = useState('');
    const [dropoffLocation, setDropoffLocation] = useState('');
    const [bookingDatetime, setBookingDatetime] = useState('');
    const [passengers, setPassengers] = useState<number>(1);
    const [luggage, setLuggage] = useState('');
    const [flightNumber, setFlightNumber] = useState('');
    const [sourceForm, setSourceForm] = useState('WhatsApp');
    const [status, setStatus] = useState<'pending' | 'confirmed' | 'cancelled'>('confirmed');

    /* What the admin picked. 'chauffeur' is a fourth choice in this form only:
     * it is never written to trip_selection, which stays 'outbound' because
     * confirmBookingAction reads any other value as "has a return leg". */
    const [tripMode, setTripMode] = useState<'outbound' | 'both' | 'roundtrip' | 'chauffeur'>('outbound');
    const isChauffeur = tripMode === 'chauffeur';
    const tripSelection: 'outbound' | 'both' | 'roundtrip' = isChauffeur ? 'outbound' : tripMode;

    // Return trip fields
    const [returnPickupLocation, setReturnPickupLocation] = useState('');
    const [returnDropoffLocation, setReturnDropoffLocation] = useState('');
    const [returnDatetime, setReturnDatetime] = useState('');
    const [returnFlightNumber, setReturnFlightNumber] = useState('');

    // Chauffeur hire fields — hours at disposal, where the day ends, and the stops
    const [chauffeurHours, setChauffeurHours] = useState('');
    const [chauffeurFinish, setChauffeurFinish] = useState('');
    const [stops, setStops] = useState<ChauffeurStop[]>([{ location: '', hours: '' }]);

    const updateStop = (index: number, patch: Partial<ChauffeurStop>) =>
        setStops(current => current.map((s, i) => (i === index ? { ...s, ...patch } : s)));
    const addStop = () =>
        setStops(current => (current.length >= MAX_CHAUFFEUR_STOPS ? current : [...current, { location: '', hours: '' }]));
    const removeStop = (index: number) =>
        setStops(current => (current.length <= 1 ? current : current.filter((_, i) => i !== index)));

    const [adminNotes, setAdminNotes] = useState('');
    
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [duplicateDismissed, setDuplicateDismissed] = useState(false);

    // Duplicate detection based on email or phone
    const duplicateMatch = useMemo(() => {
        if (duplicateDismissed) return null;
        const cleanEmail = email.trim().toLowerCase();
        const cleanPhone = phone.replace(/\D/g, '');

        if (!cleanEmail && cleanPhone.length < 5) return null;

        return existingBookings.find(b => {
            const bEmail = (b.email || '').trim().toLowerCase();
            const bPhone = (b.phone || '').replace(/\D/g, '');

            const matchEmail = cleanEmail && bEmail && cleanEmail === bEmail;
            const matchPhone = cleanPhone.length >= 5 && bPhone.length >= 5 && (cleanPhone.endsWith(bPhone) || bPhone.endsWith(cleanPhone));

            return matchEmail || matchPhone;
        });
    }, [email, phone, existingBookings, duplicateDismissed]);

    if (!isOpen) return null;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMsg(null);

        if (!fullName.trim()) {
            setErrorMsg('Customer name is required.');
            return;
        }
        if (isChauffeur) {
            if (!pickupLocation.trim()) {
                setErrorMsg('A start location is required.');
                return;
            }
        } else if (!pickupLocation.trim() || !dropoffLocation.trim()) {
            setErrorMsg('Pickup and drop-off locations are required.');
            return;
        }
        if (!bookingDatetime) {
            setErrorMsg('Trip date and time are required.');
            return;
        }

        const hasReturn = tripSelection !== 'outbound';
        if (hasReturn && (!returnPickupLocation.trim() || !returnDropoffLocation.trim() || !returnDatetime)) {
            setErrorMsg('Please fill in return pickup, drop-off, and datetime, or switch to One-Way Transfer.');
            return;
        }

        setLoading(true);

        /* A chauffeur hire has no drop-off, so the day's end stands in for one:
         * the finish location if given, otherwise back at the start. The
         * itinerary itself goes into service_type and customer_message, which
         * is exactly what a website chauffeur booking records. */
        const chauffeurStops = isChauffeur ? normaliseChauffeurStops(stops) : [];
        const hoursLabel = isChauffeur ? chauffeurHoursLabel(chauffeurHours) : '';
        const effectiveDropoff = isChauffeur
            ? chauffeurDropoff(pickupLocation.trim(), chauffeurFinish.trim())
            : dropoffLocation.trim();

        try {
            const res = await createManualLeadAction({
                full_name: fullName.trim(),
                email: email.trim() || undefined,
                phone: phone.trim() || undefined,
                pickup_location: pickupLocation.trim(),
                dropoff_location: effectiveDropoff,
                booking_datetime: bookingDatetime,
                passengers: Number(passengers) || 1,
                luggage: luggage.trim() || undefined,
                flight_number: flightNumber.trim() || undefined,
                source_form: sourceForm,
                status,
                trip_selection: tripSelection,
                has_return_trip: hasReturn,
                return_pickup_location: hasReturn ? returnPickupLocation.trim() : undefined,
                return_dropoff_location: hasReturn ? returnDropoffLocation.trim() : undefined,
                return_datetime: hasReturn ? returnDatetime : undefined,
                return_flight_number: hasReturn ? returnFlightNumber.trim() : undefined,
                admin_notes: adminNotes.trim() || undefined,
                ...(isChauffeur
                    ? {
                          service_type: chauffeurServiceType(hoursLabel),
                          customer_message: composeChauffeurSummary({
                              hoursLabel,
                              start: pickupLocation.trim(),
                              stops: chauffeurStops,
                              finish: chauffeurFinish.trim(),
                          }),
                      }
                    : {}),
            });

            if (res.success && res.data) {
                onLeadCreated(res.data);
                onClose();
            } else {
                setErrorMsg('Failed to create lead. Please try again.');
            }
        } catch (err: any) {
            console.error('Add lead error:', err);
            setErrorMsg(err.message || 'Error creating lead.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
            <div 
                className="bg-white rounded-[2rem] shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden" 
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-5 bg-[#0F1C2E] shrink-0">
                    <div>
                        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                            <span>+ Add Lead</span>
                            <span className="text-[10px] font-bold bg-gold/20 text-gold border border-gold/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                Manual Entry
                            </span>
                        </h2>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                            Create leads from WhatsApp, Phone, Email or Walk-in bookings
                        </p>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all"
                    >
                        ✕
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto flex-1">
                    
                    {/* Duplicate Warning Banner */}
                    {duplicateMatch && (
                        <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl space-y-3">
                            <div className="flex items-center gap-2 text-amber-900 font-black text-xs uppercase tracking-wider">
                                <span className="text-base">⚠️</span>
                                <span>Possible Duplicate Lead Found</span>
                            </div>
                            <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-xs text-navy space-y-1">
                                <div className="font-bold text-navy text-sm">{duplicateMatch.full_name}</div>
                                <div className="text-gray-600">
                                    <span className="font-semibold text-gold">Source:</span> {duplicateMatch.source_form || 'Website'} &middot;{' '}
                                    <span className="font-semibold text-gold">Status:</span> {duplicateMatch.status} &middot;{' '}
                                    <span className="font-semibold text-gold">Trip:</span> {duplicateMatch.pickup_location} → {duplicateMatch.dropoff_location}
                                </div>
                                <div className="text-gray-400 text-[11px] font-mono">
                                    Email: {duplicateMatch.email || '—'} | Phone: {duplicateMatch.phone || '—'}
                                </div>
                            </div>
                            <div className="flex gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onViewExistingLead(duplicateMatch);
                                        onClose();
                                    }}
                                    className="px-4 py-2 bg-amber-600 text-white font-bold text-xs rounded-xl hover:bg-amber-700 transition-all"
                                >
                                    👁 Open Existing Lead
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setDuplicateDismissed(true)}
                                    className="px-4 py-2 bg-white text-gray-700 border border-amber-300 font-bold text-xs rounded-xl hover:bg-amber-100 transition-all"
                                >
                                    Continue Creating New Lead
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Section 1: Source & Status */}
                    <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-gray-100 space-y-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gold">Lead Source &amp; Status</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                    Lead Source <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={sourceForm}
                                    onChange={e => setSourceForm(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-bold text-navy bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                >
                                    <option value="WhatsApp">💬 WhatsApp</option>
                                    <option value="Phone">📞 Phone Call</option>
                                    <option value="Email">📧 Email</option>
                                    <option value="Website Form">🌐 Website Form</option>
                                    <option value="Referral">🤝 Referral</option>
                                    <option value="Other">📌 Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                    Initial Status <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={status}
                                    onChange={e => setStatus(e.target.value as any)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-bold text-navy bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                >
                                    <option value="confirmed">✅ Confirmed Booking</option>
                                    <option value="pending">⏳ Pending Verification</option>
                                    <option value="cancelled">❌ Cancelled / Lost</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Customer Information */}
                    <div className="space-y-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Customer Details</p>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={fullName}
                                    onChange={e => setFullName(e.target.value)}
                                    placeholder="e.g. Mario Rossi"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => { setEmail(e.target.value); setDuplicateDismissed(false); }}
                                    placeholder="client@example.com"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Phone / WhatsApp</label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={e => { setPhone(e.target.value); setDuplicateDismissed(false); }}
                                    placeholder="+39 333 1234567"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy font-mono focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Trip Selection */}
                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                            Trip Type
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[
                                { value: 'outbound', label: 'One-Way Transfer', desc: 'Single trip' },
                                { value: 'both', label: 'Two Transfers', desc: 'Two distinct legs' },
                                { value: 'roundtrip', label: 'Round Trip', desc: 'Outbound + Return' },
                                { value: 'chauffeur', label: 'Chauffeur Only', desc: 'By the hour, own stops' },
                            ].map(opt => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setTripMode(opt.value as any)}
                                    className={`text-left p-4 rounded-2xl border-2 transition-all ${tripMode === opt.value ? 'border-gold bg-gold/10' : 'border-gray-100 hover:border-gray-200'}`}
                                >
                                    <p className="font-black text-navy text-sm">{opt.label}</p>
                                    <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Section 4: Outbound Transfer Details */}
                    <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-gray-100 space-y-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gold">
                            {tripMode === 'roundtrip' ? 'Outbound Trip'
                                : tripMode === 'both' ? 'Transfer 1'
                                    : tripMode === 'chauffeur' ? 'Chauffeur Hire'
                                        : 'Transfer Details'}
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                    {isChauffeur ? 'Start Location' : 'Pickup Location'} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={pickupLocation}
                                    onChange={e => setPickupLocation(e.target.value)}
                                    placeholder={isChauffeur ? 'e.g. Hotel Brunelleschi, Florence' : 'e.g. Rome Fiumicino Airport (FCO)'}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                            {!isChauffeur && (
                                <div className="col-span-2">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                        Drop-off Location <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={dropoffLocation}
                                        onChange={e => setDropoffLocation(e.target.value)}
                                        placeholder="e.g. Hotel Artemide, Rome"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                    {isChauffeur ? 'Start Date & Time' : 'Trip Date & Time'} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="datetime-local"
                                    required
                                    value={bookingDatetime}
                                    onChange={e => setBookingDatetime(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Flight Number</label>
                                <input
                                    type="text"
                                    value={flightNumber}
                                    onChange={e => setFlightNumber(e.target.value)}
                                    placeholder="e.g. AZ610"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Passengers</label>
                                <input
                                    type="number"
                                    min={1}
                                    max={50}
                                    value={passengers}
                                    onChange={e => setPassengers(Number(e.target.value))}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Luggage Details</label>
                                <input
                                    type="text"
                                    value={luggage}
                                    onChange={e => setLuggage(e.target.value)}
                                    placeholder="e.g. 2 Large Suitcases, 1 Carry-on"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 4b: Chauffeur Hire Details (hours + stops) */}
                    {isChauffeur && (
                        <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-gray-100 space-y-4">
                            <div className="flex items-baseline justify-between gap-3">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gold">Hours &amp; Stops</p>
                                <p className="text-[10px] font-semibold text-gray-400">Saved to the lead as its itinerary</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                        Hours Requested
                                    </label>
                                    <select
                                        value={chauffeurHours}
                                        onChange={e => setChauffeurHours(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-bold text-navy bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    >
                                        <option value="">Select hours</option>
                                        {CHAUFFEUR_HOUR_OPTIONS.map(opt => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                                        Finish At <span className="normal-case text-gray-300 font-semibold">(optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={chauffeurFinish}
                                        onChange={e => setChauffeurFinish(e.target.value)}
                                        placeholder="Leave empty to return to the start"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400">
                                    Stops Along The Way
                                </label>
                                {stops.map((stop, i) => (
                                    <div key={i} className="flex flex-col sm:flex-row gap-2">
                                        <input
                                            type="text"
                                            value={stop.location}
                                            onChange={e => updateStop(i, { location: e.target.value })}
                                            placeholder={`Stop ${i + 1} — e.g. Lucca`}
                                            aria-label={`Stop ${i + 1} location`}
                                            className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                        />
                                        <select
                                            value={stop.hours}
                                            onChange={e => updateStop(i, { hours: e.target.value })}
                                            aria-label={`Time at stop ${i + 1}`}
                                            className="px-4 py-3 border border-gray-200 rounded-xl text-sm font-bold text-navy bg-white sm:w-44 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                        >
                                            <option value="">Time there</option>
                                            {CHAUFFEUR_STOP_TIME_OPTIONS.map(opt => (
                                                <option key={opt} value={opt}>{opt}</option>
                                            ))}
                                        </select>
                                        <button
                                            type="button"
                                            onClick={() => removeStop(i)}
                                            disabled={stops.length <= 1}
                                            aria-label={`Remove stop ${i + 1}`}
                                            className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-400 font-bold text-sm hover:bg-gray-50 hover:text-red-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                                {stops.length < MAX_CHAUFFEUR_STOPS && (
                                    <button
                                        type="button"
                                        onClick={addStop}
                                        className="text-xs font-black uppercase tracking-widest text-gold hover:text-navy transition-all"
                                    >
                                        + Add Another Stop
                                    </button>
                                )}
                                <p className="text-[11px] text-gray-400 font-semibold leading-relaxed">
                                    No drop-off is needed. The lead is filed as finishing{' '}
                                    {chauffeurFinish.trim()
                                        ? <span className="text-navy">at {chauffeurFinish.trim()}</span>
                                        : pickupLocation.trim()
                                            ? <span className="text-navy">back at {pickupLocation.trim()}</span>
                                            : 'back at the start'}.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Section 5: Return Transfer Details (if roundtrip/both) */}
                    {tripSelection !== 'outbound' && (
                        <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-gray-100 space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-widest text-gold">
                                {tripSelection === 'roundtrip' ? 'Return Trip Details' : 'Transfer 2 Details'}
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Return Pickup Location</label>
                                    <input
                                        type="text"
                                        value={returnPickupLocation}
                                        onChange={e => setReturnPickupLocation(e.target.value)}
                                        placeholder="e.g. Hotel Artemide, Rome"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Return Drop-off Location</label>
                                    <input
                                        type="text"
                                        value={returnDropoffLocation}
                                        onChange={e => setReturnDropoffLocation(e.target.value)}
                                        placeholder="e.g. Rome Fiumicino Airport (FCO)"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Return Date &amp; Time</label>
                                    <input
                                        type="datetime-local"
                                        value={returnDatetime}
                                        onChange={e => setReturnDatetime(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Return Flight Number</label>
                                    <input
                                        type="text"
                                        value={returnFlightNumber}
                                        onChange={e => setReturnFlightNumber(e.target.value)}
                                        placeholder="e.g. AZ611"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Section 6: Internal Notes */}
                    <div>
                        <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                            Internal Staff Notes <span className="normal-case text-gray-300 font-semibold">(Not visible to customer)</span>
                        </label>
                        <textarea
                            value={adminNotes}
                            onChange={e => setAdminNotes(e.target.value)}
                            rows={3}
                            placeholder="e.g. Confirmed via WhatsApp. Agreed price €75. Driver assigned."
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-navy leading-relaxed focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 resize-none"
                        />
                    </div>

                    {/* Error Feedback */}
                    {errorMsg && (
                        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-bold">
                            ✕ {errorMsg}
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-4 bg-[#0F1C2E] text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-gold hover:text-navy transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                        >
                            {loading ? 'Creating Lead...' : 'Save & Create Lead'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-8 py-4 bg-gray-100 text-gray-500 font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-gray-200 transition-all"
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
