import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Coffee,
  CreditCard,
  HeartHandshake,
  Landmark,
  LocateFixed,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Stethoscope,
  Wallet,
} from 'lucide-react';
import FormAlert from '../components/FormAlert';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { LOCATIONS, SPECIALIZATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';
import { getFeeTierLabel } from '../utils/doctorFee';
import { CITY_COORDS, distanceKm, formatDistance } from '../utils/geoDistance';
import { generateHourlySchedule } from '../utils/slotGenerator';

export default function BookAppointmentPage() {
  const {
    doctors,
    facilities,
    appointments,
    currentUser,
    roleView,
    switchRoleView,
    pageParams,
    bookAppointment,
    updateAppointmentStatus,
    navigate,
    notify,
    tr,
  } = useHealthStore();

  const initialDoc = doctors.find((d) => d.id === pageParams?.doctorId) || doctors[0];
  const [selectedSpec, setSelectedSpec] = useState(
    pageParams?.doctorId ? initialDoc.specialization : 'All'
  );
  const [patientCity, setPatientCity] = useState(currentUser?.location || LOCATIONS[0]);
  const [gpsCoords, setGpsCoords] = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);

  const [doctorId, setDoctorId] = useState(initialDoc.id);
  const [date, setDate] = useState(pageParams?.date || '2026-12-10');
  const [slot, setSlot] = useState(pageParams?.slot || initialDoc.slots[0]);
  const [patientName, setPatientName] = useState(currentUser?.name || '');
  const [patientPhone, setPatientPhone] = useState(currentUser?.phone || '');
  const [reason, setReason] = useState('');
  const [needsTransport, setNeedsTransport] = useState(false);
  const [transportAddress, setTransportAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('suresh@okicici');
  const [cardNumber, setCardNumber] = useState('4532 8810 4412 9042');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('123');
  const [bankName, setBankName] = useState('State Bank of India');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (pageParams?.doctorId) {
      const doc = doctors.find((d) => d.id === pageParams.doctorId);
      if (doc) {
        setSelectedSpec(doc.specialization);
        setDoctorId(doc.id);
        setSlot(pageParams.slot || doc.slots[0]);
      }
    }
    if (pageParams?.date) setDate(pageParams.date);
  }, [pageParams, doctors]);

  const userOrigin = useMemo(
    () => gpsCoords || CITY_COORDS[patientCity] || CITY_COORDS.Pune,
    [gpsCoords, patientCity]
  );

  // Rank hospitals offering the chosen specialization by nearest distance
  const rankedFacilities = useMemo(() => {
    return facilities
      .filter((fac) => {
        if (selectedSpec === 'All') return true;
        const hasDept = fac.departments.includes(selectedSpec);
        const hasDoctor = doctors.some(
          (d) => d.facilityId === fac.id && d.specialization === selectedSpec
        );
        return hasDept || hasDoctor;
      })
      .map((fac) => ({
        ...fac,
        distanceKm: fac.coords
          ? distanceKm(userOrigin.lat, userOrigin.lng, fac.coords.lat, fac.coords.lng)
          : 999,
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [facilities, doctors, selectedSpec, userOrigin]);

  const nearestFacility = rankedFacilities[0] || null;

  // Suggest doctors matching chosen specialization, prioritized by nearest hospital distance & rating
  const suggestedDoctors = useMemo(() => {
    const facMap = Object.fromEntries(facilities.map((f) => [f.id, f]));
    return doctors
      .filter((d) => selectedSpec === 'All' || d.specialization === selectedSpec)
      .map((d) => {
        const fac = facMap[d.facilityId];
        const dist = fac?.coords
          ? distanceKm(userOrigin.lat, userOrigin.lng, fac.coords.lat, fac.coords.lng)
          : 999;
        return { ...d, distanceKm: dist };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm || b.rating - a.rating);
  }, [doctors, facilities, selectedSpec, userOrigin]);

  const selectDoctorAndFirstSlot = (doc) => {
    if (!doc) return;
    setDoctorId(doc.id);
    if (doc.slots?.length) setSlot(doc.slots[0]);
  };

  const handleSpecChange = (nextSpec) => {
    setSelectedSpec(nextSpec);
    const facMap = Object.fromEntries(facilities.map((f) => [f.id, f]));
    const matching = doctors
      .filter((d) => nextSpec === 'All' || d.specialization === nextSpec)
      .map((d) => {
        const fac = facMap[d.facilityId];
        const dist = fac?.coords
          ? distanceKm(userOrigin.lat, userOrigin.lng, fac.coords.lat, fac.coords.lng)
          : 999;
        return { ...d, distanceKm: dist };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm || b.rating - a.rating);

    if (matching.length > 0) {
      selectDoctorAndFirstSlot(matching[0]);
    }
  };

  const handleCityChange = (nextCity) => {
    setPatientCity(nextCity);
    setGpsCoords(null);
    const origin = CITY_COORDS[nextCity] || CITY_COORDS.Pune;
    const facMap = Object.fromEntries(facilities.map((f) => [f.id, f]));
    const matching = doctors
      .filter((d) => selectedSpec === 'All' || d.specialization === selectedSpec)
      .map((d) => {
        const fac = facMap[d.facilityId];
        const dist = fac?.coords
          ? distanceKm(origin.lat, origin.lng, fac.coords.lat, fac.coords.lng)
          : 999;
        return { ...d, distanceKm: dist };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm || b.rating - a.rating);

    if (matching.length > 0) {
      selectDoctorAndFirstSlot(matching[0]);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      notify('Browser GPS unavailable; using selected city for nearest hospital lookup.', 'info');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setGpsCoords(coords);
        setGpsLoading(false);

        // Identify closest city & nearest matching specialist
        let bestCity = patientCity;
        let bestCityDist = Infinity;
        Object.entries(CITY_COORDS).forEach(([city, c]) => {
          const d = distanceKm(coords.lat, coords.lng, c.lat, c.lng);
          if (d < bestCityDist) {
            bestCityDist = d;
            bestCity = city;
          }
        });
        setPatientCity(bestCity);

        const facMap = Object.fromEntries(facilities.map((f) => [f.id, f]));
        const matching = doctors
          .filter((d) => selectedSpec === 'All' || d.specialization === selectedSpec)
          .map((d) => {
            const fac = facMap[d.facilityId];
            const dist = fac?.coords
              ? distanceKm(coords.lat, coords.lng, fac.coords.lat, fac.coords.lng)
              : 999;
            return { ...d, distanceKm: dist };
          })
          .sort((a, b) => a.distanceKm - b.distanceKm || b.rating - a.rating);

        if (matching.length > 0) {
          selectDoctorAndFirstSlot(matching[0]);
        }
        notify(`Location detected near ${bestCity}! Nearest hospital & specialist matched.`);
      },
      () => {
        setGpsLoading(false);
        notify('Location permission declined. Using selected city to suggest nearest hospital.', 'info');
      },
      { timeout: 6000 }
    );
  };

  const activeDoctor = doctors.find((d) => d.id === doctorId) || doctors[0];
  const scheduleInfo = useMemo(
    () =>
      activeDoctor?.schedule
        ? generateHourlySchedule(activeDoctor.schedule)
        : {
            slots: activeDoctor.slots,
            timeline: activeDoctor.slots.map((label) => ({ label, isLunch: false })),
            lunchLabel: 'None',
          },
    [activeDoctor]
  );
  const takenSlots = appointments
    .filter(
      (a) =>
        a.doctorId === activeDoctor.id &&
        a.date === date &&
        !['Cancelled', 'Rejected', 'Expired'].includes(a.status)
    )
    .map((a) => a.slot);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (patientName.trim().length < 2) {
      setError('Please enter patient full name.');
      return;
    }
    if (patientPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit contact number.');
      return;
    }
    if (!slot) {
      setError('Please choose an available time slot.');
      return;
    }

    let paymentDetails = '';
    if (paymentMethod === 'UPI') {
      if (!upiId.trim().includes('@') || upiId.trim().length < 5) {
        setError('Please enter a valid UPI ID (e.g., name@okicici) to pay the booking fee.');
        return;
      }
      paymentDetails = upiId.trim();
    } else if (paymentMethod === 'Card') {
      const cardDigits = cardNumber.replace(/\D/g, '');
      if (cardDigits.length < 12) {
        setError('Please enter a valid 16-digit card number (demo).');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry.trim()) || cardCvv.replace(/\D/g, '').length < 3) {
        setError('Please enter valid Card Expiry (MM/YY) and 3-digit CVV.');
        return;
      }
      paymentDetails = `•••• ${cardDigits.slice(-4)}`;
    } else {
      paymentDetails = bankName;
    }

    const res = bookAppointment({
      doctorId: activeDoctor.id,
      date,
      slot,
      patientName,
      patientPhone,
      reason,
      needsTransport,
      transportAddress,
      paymentMethod,
      paymentDetails,
      paymentConfirmed: true,
    });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setConfirmedBooking(res.appointment);
    setReason('');
    setNeedsTransport(false);
    setTransportAddress('');
  };

  if (roleView === 'doctor') {
    return (
      <div>
        <PageHeader
          badge="Doctor View · Booking Disabled"
          title="Appointment Booking Is for Patients Only"
          subtitle="In Doctor View, you manage your available 1-hour appointment times and lunch breaks rather than booking appointments."
        />
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 text-center">
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              No Patient Booking Option in Doctor Interface
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Open your Doctor Hub to set your available 1-hour time slots, or switch back to Patient View if you want to book a consultation.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('doctor-dashboard')}
                className="rounded-xl bg-[#0D9488] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0F766E]"
              >
                Open Doctor Availability Hub
              </button>
              <button
                type="button"
                onClick={() => switchRoleView('patient')}
                className="rounded-xl border border-slate-200 bg-white/85 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-white"
              >
                Switch to Patient View
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        badge="Module 1 · Appointment Booking"
        title="Book Doctor Appointment"
        subtitle="Select a doctor, pick an open slot, and receive instant simulated booking confirmation."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {confirmedBooking ? (
          <div className="glass-panel mx-auto max-w-2xl rounded-3xl border-emerald-200/90 p-8">
            <div className="flex items-center gap-3 text-emerald-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                  Requested · Doctor Accepts/Rejects Within 30 Min
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                  Booking ID: {confirmedBooking.id}
                </h2>
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-2xl bg-slate-50 p-5 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-500">Doctor &amp; Specialty</p>
                <p className="font-bold text-slate-900">{confirmedBooking.doctorName}</p>
                <p className="text-xs text-[#0B5ED7]">{confirmedBooking.specialization}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Hospital / Clinic</p>
                <p className="font-bold text-slate-900">{confirmedBooking.facilityName}</p>
                <p className="text-xs text-slate-500">{confirmedBooking.location}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Date &amp; Time Slot</p>
                <p className="font-bold text-slate-900">
                  {confirmedBooking.date} at {confirmedBooking.slot}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Patient</p>
                <p className="font-bold text-slate-900">{confirmedBooking.patientName}</p>
                <p className="text-xs text-slate-500">{confirmedBooking.patientPhone}</p>
              </div>
              <div className="sm:col-span-2 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs">
                <p className="font-bold text-emerald-900">
                  {tr('Payment Paid (Demo)')}: ₹{confirmedBooking.paidAmount} · {confirmedBooking.paymentMethod}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-emerald-700">
                  Transaction Ref: {confirmedBooking.transactionId} · {confirmedBooking.paymentStatus}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('user-dashboard')}
                className="rounded-xl bg-[#0B5ED7] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#094BB0]"
              >
                Track in User Dashboard
              </button>
              <button
                type="button"
                onClick={() => navigate('blood-donation')}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Need Blood / Medicine Aid?
              </button>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              className="glass-panel space-y-5 rounded-2xl p-6 lg:col-span-7"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                {tr('Patient & Slot Details')}
              </h2>
              <FormAlert message={error} />

              {/* Smart Specialization & Nearest Hospital Finder */}
              <div className="glass-inset space-y-4 rounded-2xl border-blue-200/75 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5ED7]">
                    <Sparkles className="h-4 w-4" />
                    {tr('Smart Specialist & Nearest Hospital Finder')}
                  </span>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={gpsLoading}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50/90 px-3 py-1.5 text-[11px] font-bold text-[#0F766E] transition hover:bg-teal-100 disabled:opacity-60"
                  >
                    <LocateFixed className="h-3.5 w-3.5" />
                    {gpsLoading
                      ? tr('Detecting GPS...')
                      : gpsCoords
                        ? tr('GPS Active ✓')
                        : tr('Use My GPS Location')}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {tr('1. Choose Specialization')}
                    </label>
                    <select
                      value={selectedSpec}
                      onChange={(e) => handleSpecChange(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:border-[#0B5ED7]"
                    >
                      <option value="All">{tr('All Specializations')}</option>
                      {SPECIALIZATIONS.map((s) => (
                        <option key={s} value={s}>{tr(s)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {tr('2. Your City / Location')}
                    </label>
                    <select
                      value={patientCity}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:border-[#0D9488]"
                    >
                      {LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>{tr(loc)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Auto-Matched Nearest Hospital */}
                {nearestFacility && (
                  <div className="rounded-xl border border-teal-200/80 bg-teal-50/60 p-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#0F766E]">
                        <Building2 className="h-3.5 w-3.5" />
                        {tr('Nearest Hospital')}: {nearestFacility.name}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B5ED7] ring-1 ring-blue-200">
                        {formatDistance(nearestFacility.distanceKm)} {tr('away')}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      {nearestFacility.address} · {nearestFacility.phone}
                    </p>
                  </div>
                )}

                {/* Suggested Doctors List */}
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-600 uppercase">
                    <Stethoscope className="h-3.5 w-3.5 text-[#0B5ED7]" />
                    {tr('Suggested Doctors')} ({suggestedDoctors.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {suggestedDoctors.slice(0, 4).map((doc, idx) => {
                      const isChosen = activeDoctor.id === doc.id;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => selectDoctorAndFirstSlot(doc)}
                          className={`rounded-xl border p-2.5 text-left transition ${
                            isChosen
                              ? 'border-[#0B5ED7] bg-blue-50/90 ring-1 ring-[#0B5ED7]'
                              : 'border-slate-200 bg-white/85 hover:border-blue-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-xs font-bold text-slate-900">
                              {doc.name}
                            </span>
                            {idx === 0 && (
                              <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                                {tr('Nearest')}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-[11px] font-semibold text-[#0B5ED7]">
                            {tr(doc.specialization)} · ₹{doc.fee} ({doc.rating}★)
                          </p>
                          <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                            <span className="truncate">{doc.facilityName}</span>
                            <span className="ml-1 inline-flex shrink-0 items-center gap-0.5 font-bold text-slate-700">
                              <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
                              {doc.rating} · {formatDistance(doc.distanceKm)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">{tr('Select Doctor *')}</label>
                  <select
                    value={activeDoctor.id}
                    onChange={(e) => {
                      const nextDoc = doctors.find((d) => d.id === e.target.value);
                      selectDoctorAndFirstSlot(nextDoc);
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                  >
                    {suggestedDoctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({tr(d.specialization)} · {tr(d.location)} · {formatDistance(d.distanceKm)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">{tr('Preferred Date *')}</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-[#0B5ED7]" />
                    {tr('Choose 1-Hour Time Slot *')}
                  </label>
                  {scheduleInfo.lunchLabel !== 'None' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                      <Coffee className="h-3 w-3" /> {tr('Lunch')}: {scheduleInfo.lunchLabel}
                    </span>
                  )}
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                  {scheduleInfo.timeline.map((item) => {
                    if (item.isLunch) {
                      return (
                        <div
                          key={item.label}
                          title="Doctor Lunch Break"
                          className="flex cursor-not-allowed items-center justify-center gap-1 rounded-xl border border-amber-200 bg-amber-50/75 px-2 py-2 text-[11px] font-bold text-amber-800"
                        >
                          <Coffee className="h-3 w-3 shrink-0" />
                          <span>Lunch</span>
                        </div>
                      );
                    }
                    if (item.isBlocked) {
                      return null;
                    }
                    const s = item.label;
                    const taken = takenSlots.includes(s);
                    const selected = slot === s && !taken;
                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={taken}
                        onClick={() => setSlot(s)}
                        className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition ${
                          taken
                            ? 'cursor-not-allowed border-slate-100 bg-slate-100 text-slate-400 line-through'
                            : selected
                              ? 'border-[#0B5ED7] bg-[#0B5ED7] text-white shadow-xs'
                              : 'border-slate-200 bg-white/80 text-slate-700 hover:border-[#0B5ED7]'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">{tr('Patient Full Name *')}</label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g., Suresh Kulkarni"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">{tr('Mobile Number *')}</label>
                  <input
                    type="tel"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+91 98220 44110"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">{tr('Visit Reason / Notes')}</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g., Routine check-up or prescription review"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>

              {/* Connected Journey Option: Link Volunteer Transport */}
              <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={needsTransport}
                    onChange={(e) => setNeedsTransport(e.target.checked)}
                    className="mt-0.5 accent-[#0D9488]"
                  />
                  <span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                      <HeartHandshake className="h-3.5 w-3.5" />
                      Also request Community Volunteer Hospital Transport
                    </span>
                    <span className="mt-0.5 block font-normal text-slate-600">
                      Automatically posts a connected pickup task on the Volunteer Dashboard.
                    </span>
                  </span>
                </label>

                {needsTransport && (
                  <input
                    type="text"
                    value={transportAddress}
                    onChange={(e) => setTransportAddress(e.target.value)}
                    placeholder="Pickup landmark / address..."
                    className="mt-3 w-full rounded-xl border border-teal-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-[#0D9488]"
                  />
                )}
              </div>

              {/* Simulated Payment Checkout (Required to Book Appointment) */}
              <div className="glass-inset space-y-4 rounded-2xl border-blue-200/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B5ED7]">
                      <Wallet className="h-4 w-4" />
                      {tr('Consultation Payment (Demo Checkout)')}
                    </span>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      {tr('Booking fee scales with doctor review stars')} ({activeDoctor.rating}★ · {tr(getFeeTierLabel(activeDoctor.rating))})
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">{tr('Total Payable')}</p>
                    <p className="font-display text-2xl font-extrabold text-[#0B5ED7]">
                      ₹{activeDoctor.fee}
                    </p>
                  </div>
                </div>

                {/* Payment Method Tabs */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'UPI', label: 'UPI', icon: Smartphone },
                    { id: 'Card', label: 'Card', icon: CreditCard },
                    { id: 'Net Banking', label: 'Net Banking', icon: Landmark },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          active
                            ? 'border-[#0B5ED7] bg-blue-50 text-[#0B5ED7] ring-1 ring-[#0B5ED7]'
                            : 'border-slate-200 bg-white/85 text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tr(m.label)}</span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'UPI' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {tr('UPI ID (PhonePe / GPay / BHIM) *')}
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@okicici"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#0B5ED7]"
                    />
                  </div>
                )}

                {paymentMethod === 'Card' && (
                  <div className="grid gap-3 sm:grid-cols-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700">{tr('Card Number *')}</label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(
                            e.target.value
                              .replace(/\D/g, '')
                              .slice(0, 16)
                              .replace(/(\d{4})(?=\d)/g, '$1 ')
                          )
                        }
                        placeholder="4532 8810 4412 9042"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-[#0B5ED7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">{tr('Expiry *')}</label>
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-[#0B5ED7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">CVV *</label>
                      <input
                        type="password"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="123"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-[#0B5ED7]"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'Net Banking' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">{tr('Select Bank *')}</label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold outline-none focus:border-[#0B5ED7]"
                    >
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Bank of Maharashtra</option>
                    </select>
                  </div>
                )}

                <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                  {tr('Simulated demo payment only (no real money charged). Auto-refunded in demo if doctor rejects or you cancel.')}
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#094BB0]"
              >
                <CalendarCheck className="h-4 w-4" />
                {tr('Pay')} ₹{activeDoctor.fee} &amp; {tr('Confirm Simulated Appointment')}
              </button>
            </form>

            {/* Right Summary + Appointment History */}
            <div className="space-y-6 lg:col-span-5">
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#0B5ED7] uppercase">{tr('Selected Specialist')}</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    {activeDoctor.rating} ★
                  </span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">{activeDoctor.name}</h3>
                <p className="text-xs font-semibold text-slate-600">
                  {tr(activeDoctor.specialization)} · {activeDoctor.facilityName}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {tr(activeDoctor.location)} · <strong className="text-[#0B5ED7]">₹{activeDoctor.fee}</strong> ({tr(getFeeTierLabel(activeDoctor.rating))})
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-5">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {tr('Appointment History & Status')} ({appointments.length})
                </h3>
                <div className="mt-3 space-y-3">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900">{apt.id} · {apt.doctorName}</span>
                        <StatusBadge status={apt.status} />
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        {apt.date} at {apt.slot} · {apt.facilityName}
                      </p>
                      {apt.paidAmount && (
                        <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                          ₹{apt.paidAmount} · {apt.paymentStatus || 'Paid (Demo)'} ({apt.paymentMethod})
                        </p>
                      )}
                      {apt.decisionNote && (
                        <p className="mt-1 text-[11px] font-medium text-slate-500">
                          Doctor Note: {apt.decisionNote}
                        </p>
                      )}
                      {['Pending Approval', 'Confirmed', 'Accepted'].includes(apt.status) && (
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                            className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                          >
                            Mark Completed
                          </button>
                          <button
                            type="button"
                            onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                            className="rounded-lg bg-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-300"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
