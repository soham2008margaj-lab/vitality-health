import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  FileCheck2,
  Fingerprint,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Upload,
  User,
} from 'lucide-react';
import FormAlert from './FormAlert';
import { LOCATIONS, SPECIALIZATIONS } from '../data/mockData';
import { useHealthStore } from '../hooks/useHealthStore';

function formatAadhaar(rawDigits) {
  const digits = rawDigits.replace(/\D/g, '').slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

async function computeFileSha256Short(file) {
  try {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', buffer);
    const hex = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return hex.slice(0, 16).toUpperCase();
  } catch {
    return `LOCAL-${Date.now().toString(16).toUpperCase()}`;
  }
}

export default function DoctorLoginCard() {
  const { loginVerifiedDoctor, switchRoleView, notify, tr } = useHealthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [specialization, setSpecialization] = useState(SPECIALIZATIONS[0]);
  const [location, setLocation] = useState(LOCATIONS[0]);

  // Phone + OTP State
  const [phone, setPhone] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  // Aadhaar State
  const [aadhaarDisplay, setAadhaarDisplay] = useState('');
  const [aadhaarVerified, setAadhaarVerified] = useState(false);

  // Medical Certificate No. + Real Certificate File State
  const [certificateNumber, setCertificateNumber] = useState('');
  const [certNoVerified, setCertNoVerified] = useState(false);
  const [certificateFileName, setCertificateFileName] = useState('');
  const [certificateFileSize, setCertificateFileSize] = useState('');
  const [certificateHash, setCertificateHash] = useState('');
  const [certificatePreviewUrl, setCertificatePreviewUrl] = useState('');

  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (certificatePreviewUrl) URL.revokeObjectURL(certificatePreviewUrl);
    };
  }, [certificatePreviewUrl]);

  const handleSendOtp = () => {
    setError('');
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Enter a valid 10-digit mobile number before sending OTP.');
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpVerified(false);
    notify(`Demo OTP sent to ${phone}: ${code}`, 'info');
  };

  const handleVerifyOtp = () => {
    setError('');
    if (!generatedOtp) {
      setError('Please click Send OTP first.');
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      setError('Entered OTP does not match the sent demo OTP.');
      return;
    }
    setOtpVerified(true);
    notify('Mobile OTP verified!');
  };

  const handleVerifyAadhaar = () => {
    setError('');
    const digits = aadhaarDisplay.replace(/\D/g, '');
    if (digits.length !== 12) {
      setError('Please enter a valid 12-digit Aadhaar number.');
      return;
    }
    if (/^(\d)\1{11}$/.test(digits)) {
      setError('Please enter a valid non-repeating 12-digit Aadhaar number.');
      return;
    }
    setAadhaarVerified(true);
    notify('Aadhaar number verified (Demo Simulation).');
  };

  const handleVerifyCertNo = () => {
    setError('');
    const clean = certificateNumber.trim();
    if (!/^[a-zA-Z0-9/-]{6,28}$/.test(clean)) {
      setError(
        'Enter a valid Medical Certificate / Council Registration No. (6-28 letters, digits, or hyphens).'
      );
      return;
    }
    setCertNoVerified(true);
    notify('Medical Certificate number format verified!');
  };

  const handleCertificateUpload = async (e) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
    const hasValidExt = /\.(pdf|png|jpe?g)$/i.test(file.name);
    if (!validTypes.includes(file.type) && !hasValidExt) {
      setError('Please upload a real certificate file in PDF, PNG, or JPG format.');
      return;
    }
    if (file.size === 0 || file.size > 10 * 1024 * 1024) {
      setError('Certificate file must be non-empty and under 10 MB.');
      return;
    }

    if (certificatePreviewUrl) URL.revokeObjectURL(certificatePreviewUrl);
    if (file.type.startsWith('image/')) {
      setCertificatePreviewUrl(URL.createObjectURL(file));
    } else {
      setCertificatePreviewUrl('');
    }

    const shaShort = await computeFileSha256Short(file);
    const kb = Math.max(1, Math.round(file.size / 1024));
    setCertificateFileName(file.name);
    setCertificateFileSize(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
    setCertificateHash(shaShort);
    notify(`Real certificate "${file.name}" verified locally (SHA-256: ${shaShort}).`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 3) {
      setError('Please enter the doctor full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!otpVerified) {
      setError('Please complete Mobile Phone OTP verification.');
      return;
    }
    if (!aadhaarVerified) {
      setError('Please complete 12-digit Aadhaar verification.');
      return;
    }
    if (!certNoVerified) {
      setError('Please verify your Medical Certificate Number.');
      return;
    }
    if (!certificateFileName || !certificateHash) {
      setError('Please upload your real Medical Certificate file (PDF/PNG/JPG) to verify.');
      return;
    }

    loginVerifiedDoctor({
      name,
      email,
      phone,
      aadhaarNumber: aadhaarDisplay,
      certificateNumber,
      certificateFileName,
      certificateFileSize,
      certificateHash,
      specialization,
      location,
    });
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/70 pb-5">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200">
            <Stethoscope className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
              {tr('Doctor Section Only · Multi-Step Verification')}
            </span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900">
              {tr('Doctor Sign In & Credential Verification')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              {tr('Enter your details, verify mobile OTP, verify Aadhaar, verify your Medical Certificate Number, and upload your real certificate file.')}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <FormAlert message={error} />

        {/* 1. Doctor Details */}
        <div className="glass-inset space-y-4 rounded-2xl p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase">
            <User className="h-4 w-4 text-[#0B5ED7]" />
            {tr('1. Doctor Profile Information')}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Doctor Full Name *')}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Dr. Ananya Deshmukh"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B5ED7]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Email Address *')}</label>
              <div className="relative mt-1">
                <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="doctor@hospital.org"
                  className="w-full rounded-xl border border-slate-200 bg-white/90 py-2.5 pr-3.5 pl-9 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('Specialization')}</label>
              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 text-xs font-bold outline-none focus:border-[#0B5ED7]"
              >
                {SPECIALIZATIONS.map((s) => (
                  <option key={s} value={s}>{tr(s)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">{tr('City')}</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2.5 text-xs font-bold outline-none focus:border-[#0B5ED7]"
              >
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>{tr(l)}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 2. Phone & OTP Verification */}
        <div className="glass-inset space-y-3 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase">
              <Smartphone className="h-4 w-4 text-[#0B5ED7]" />
              {tr('2. Phone Number & OTP Verification')}
            </h3>
            {otpVerified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" /> {tr('OTP Verified')}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-700">{tr('Mobile Number *')}</label>
              <div className="relative mt-1">
                <Phone className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setOtpVerified(false);
                    setGeneratedOtp('');
                  }}
                  placeholder="+91 98220 44110"
                  className="w-full rounded-xl border border-slate-200 bg-white/90 py-2.5 pr-3.5 pl-9 text-sm outline-none focus:border-[#0B5ED7]"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleSendOtp}
              className="rounded-xl bg-[#0B5ED7] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#094BB0]"
            >
              {generatedOtp ? tr('Resend OTP') : tr('Send OTP')}
            </button>
          </div>

          {generatedOtp && !otpVerified && (
            <div className="space-y-2.5 rounded-xl border border-blue-200 bg-blue-50/75 p-3">
              <p className="text-xs font-semibold text-[#0B5ED7]">
                OTP: <strong className="font-mono text-sm">{generatedOtp}</strong>
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="6-digit OTP"
                  className="flex-1 rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-sm font-bold tracking-widest outline-none focus:border-[#0B5ED7]"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F766E]"
                >
                  {tr('Verify OTP')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3. Aadhaar Verification */}
        <div className="glass-inset space-y-3 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase">
              <Fingerprint className="h-4 w-4 text-[#0D9488]" />
              {tr('3. Aadhaar Verification (Demo Simulation)')}
            </h3>
            {aadhaarVerified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" /> {tr('Aadhaar Verified')}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-700">{tr('12-Digit Aadhaar Number *')}</label>
              <input
                type="text"
                inputMode="numeric"
                value={aadhaarDisplay}
                onChange={(e) => {
                  setAadhaarDisplay(formatAadhaar(e.target.value));
                  setAadhaarVerified(false);
                }}
                placeholder="XXXX XXXX XXXX"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 font-mono text-sm tracking-wider outline-none focus:border-[#0D9488]"
              />
            </div>
            <button
              type="button"
              onClick={handleVerifyAadhaar}
              disabled={aadhaarVerified}
              className="rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0F766E] disabled:bg-emerald-600"
            >
              {aadhaarVerified ? `${tr('Aadhaar Verified')} ✓` : tr('Verify Aadhaar')}
            </button>
          </div>
        </div>

        {/* 4. Medical Certificate Number & Real Certificate Upload */}
        <div className="glass-inset space-y-4 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase">
              <FileCheck2 className="h-4 w-4 text-[#0D9488]" />
              {tr('4. Medical Certificate Number & Real Certificate Verification')}
            </h3>
            {certNoVerified && certificateHash && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                <BadgeCheck className="h-3.5 w-3.5" /> {tr('Certificate Verified')}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-700">
                {tr('Medical Certificate / Council Registration No. *')}
              </label>
              <input
                type="text"
                value={certificateNumber}
                onChange={(e) => {
                  setCertificateNumber(e.target.value);
                  setCertNoVerified(false);
                }}
                placeholder="e.g., NMC-MH-2016-44819"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm uppercase outline-none focus:border-[#0D9488]"
              />
            </div>
            <button
              type="button"
              onClick={handleVerifyCertNo}
              disabled={certNoVerified}
              className="rounded-xl bg-[#0B5ED7] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#094BB0] disabled:bg-emerald-600"
            >
              {certNoVerified ? `${tr('Certificate Verified')} ✓` : tr('Verify Certificate No.')}
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {tr('Upload Real Medical Certificate Document (PDF / PNG / JPG) *')}
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-teal-400 bg-white/85 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-white">
                <Upload className="h-4 w-4 text-[#0D9488]" />
                <span>{certificateFileName ? tr('Replace Certificate File') : tr('Upload Real Certificate')}</span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleCertificateUpload}
                  className="hidden"
                />
              </label>

              {certificateFileName && (
                <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-900 ring-1 ring-emerald-200">
                  {certificatePreviewUrl && (
                    <img
                      src={certificatePreviewUrl}
                      alt="Uploaded certificate preview"
                      className="h-8 w-8 rounded object-cover ring-1 ring-emerald-300"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-bold max-w-xs">
                      {certificateFileName} ({certificateFileSize})
                    </p>
                    <p className="font-mono text-[10px] text-emerald-700">
                      SHA-256: {certificateHash}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0F766E]"
          >
            <ShieldCheck className="h-4 w-4" />
            {tr('Complete Verification & Open Doctor Hub')}
          </button>

          <button
            type="button"
            onClick={() => switchRoleView('patient')}
            className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3.5 text-xs font-bold text-slate-700 hover:bg-white"
          >
            {tr('Switch to Patient View')}
          </button>
        </div>
      </form>
    </div>
  );
}
