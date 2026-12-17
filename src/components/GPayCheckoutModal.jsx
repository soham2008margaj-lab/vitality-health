import { useEffect, useState } from 'react';
import { Check, Delete, Landmark, Lock, ShieldCheck, X } from 'lucide-react';
import { useHealthStore } from '../hooks/useHealthStore';

function GoogleGMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.47H12v4.67h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3.01c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.62H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.38l4.01-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.26 6.62l4.01 3.1C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

export default function GPayCheckoutModal({
  open,
  amount,
  doctorName,
  doctorRating,
  slot,
  date,
  upiId,
  bankName,
  onClose,
  onSuccess,
}) {
  const { tr } = useHealthStore();
  const [stage, setStage] = useState('pin'); // 'pin' | 'processing' | 'done'
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [txId, setTxId] = useState('');

  useEffect(() => {
    if (open) {
      setStage('pin');
      setPin('');
      setPinError('');
      setTxId('');
    }
  }, [open]);

  if (!open) return null;

  const appendDigit = (d) => {
    setPinError('');
    setPin((prev) => (prev.length < 4 ? prev + d : prev));
  };

  const handleBackspace = () => {
    setPinError('');
    setPin((prev) => prev.slice(0, -1));
  };

  const handlePayNow = () => {
    if (pin.length < 4) {
      setPinError(tr('Enter 4-digit GPay UPI PIN (e.g., 1234)'));
      return;
    }
    setPinError('');
    setStage('processing');

    const generatedTx = `GPAY-${String(Date.now()).slice(-6)}`;
    setTxId(generatedTx);

    setTimeout(() => {
      setStage('done');
      setTimeout(() => {
        onSuccess({
          transactionId: generatedTx,
          upiId,
          bankName,
        });
      }, 1150);
    }, 950);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Google Pay Simulated Checkout"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-md sm:items-center sm:p-4"
    >
      <div className="glass-panel relative w-full max-w-md overflow-hidden rounded-t-3xl border-blue-200/70 shadow-2xl sm:rounded-3xl">
        {/* Top GPay Header */}
        <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs ring-1 ring-slate-200">
              <GoogleGMark />
            </div>
            <div>
              <p className="font-display text-sm font-extrabold text-slate-900">
                Google Pay <span className="text-xs font-bold text-[#0B5ED7]">(GPay Demo)</span>
              </p>
              <p className="text-[11px] text-slate-500">
                {tr('Simulated UPI Payment · No real money charged')}
              </p>
            </div>
          </div>

          {stage === 'pin' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Cancel payment"
              className="rounded-xl border border-slate-200 bg-white/80 p-1.5 text-slate-600 hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Stage 1: UPI PIN Entry */}
        {stage === 'pin' && (
          <div className="p-5 space-y-4">
            {/* Merchant & Amount Summary */}
            <div className="glass-inset rounded-2xl p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase">
                    {tr('Paying To')}
                  </p>
                  <p className="font-display text-sm font-extrabold text-slate-900">
                    Vitality · {doctorName}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {date} · {slot} ({doctorRating}★)
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-extrabold text-[#1A73E8]">₹{amount}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Landmark className="h-3.5 w-3.5 text-[#1A73E8]" />
                  {bankName} •••• 4821
                </span>
                <span className="font-mono text-slate-500">{upiId}</span>
              </div>
            </div>

            {/* 4-Digit UPI PIN Dots */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700">
                <Lock className="h-3.5 w-3.5 text-[#1A73E8]" />
                <span>{tr('Enter 4-Digit GPay UPI PIN (Demo)')}</span>
              </div>

              <div className="mt-3 flex justify-center gap-3">
                {[0, 1, 2, 3].map((idx) => {
                  const filled = idx < pin.length;
                  return (
                    <div
                      key={idx}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 font-display text-lg font-extrabold transition ${
                        filled
                          ? 'border-[#1A73E8] bg-blue-50 text-[#1A73E8]'
                          : 'border-slate-200 bg-white/80 text-slate-400'
                      }`}
                    >
                      {filled ? '●' : ''}
                    </div>
                  );
                })}
              </div>

              {pinError && (
                <p className="mt-2 text-xs font-semibold text-red-600">{pinError}</p>
              )}

              <button
                type="button"
                onClick={() => {
                  setPin('1234');
                  setPinError('');
                }}
                className="mt-2.5 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#1A73E8] hover:bg-blue-100"
              >
                {tr('Fill Demo PIN (1234)')}
              </button>
            </div>

            {/* Compact GPay Keypad */}
            <div className="grid grid-cols-3 gap-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => appendDigit(digit)}
                  className="rounded-xl border border-slate-200 bg-white/85 py-2.5 font-display text-base font-bold text-slate-900 shadow-2xs transition hover:bg-blue-50 active:scale-95"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleBackspace}
                aria-label="Backspace"
                className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-100/90 py-2.5 text-slate-700 hover:bg-slate-200"
              >
                <Delete className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => appendDigit('0')}
                className="rounded-xl border border-slate-200 bg-white/85 py-2.5 font-display text-base font-bold text-slate-900 shadow-2xs transition hover:bg-blue-50 active:scale-95"
              >
                0
              </button>
              <button
                type="button"
                onClick={handlePayNow}
                className="flex items-center justify-center rounded-xl bg-[#1A73E8] py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#1558B0]"
              >
                {tr('Pay')} ₹{amount}
              </button>
            </div>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              {tr('Secured GPay Demo Simulation · 100% refundable if rejected')}
            </p>
          </div>
        )}

        {/* Stage 2: Processing */}
        {stage === 'processing' && (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-t-[#4285F4] border-r-[#34A853] border-b-[#FBBC05] border-l-[#EA4335]" />
              <GoogleGMark />
            </div>
            <h3 className="mt-5 font-display text-lg font-extrabold text-slate-900">
              {tr('Processing Google Pay Payment...')}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              ₹{amount} → Vitality · {doctorName}
            </p>
          </div>
        )}

        {/* Stage 3: GPay Success */}
        {stage === 'done' && (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#34A853] text-white shadow-lg">
              <Check className="h-9 w-9 stroke-[3]" />
            </div>
            <h3 className="mt-4 font-display text-xl font-extrabold text-slate-900">
              ₹{amount} {tr('Paid via Google Pay!')}
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              {doctorName} · {date} at {slot}
            </p>
            <span className="mt-3 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
              {txId} · {tr('Confirming Appointment...')}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
