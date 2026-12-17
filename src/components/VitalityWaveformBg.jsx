import { useHealthStore } from '../hooks/useHealthStore';

// Seamless repeating ECG Heartbeat (P-QRS-T) & Ventilator Airway Waveforms under a Matte Frosted Glass layer
const ECG_SEGMENT =
  '0,70 28,70 36,63 44,70 58,70 64,78 72,18 80,104 88,70 104,70 116,58 130,70 164,70 192,70 200,63 208,70 222,70 228,78 236,18 244,104 252,70 268,70 280,58 294,70 328,70 356,70 364,63 372,70 386,70 392,78 400,18 408,104 416,70 432,70 444,58 458,70 492,70 520,70 528,63 536,70 550,70 556,78 564,18 572,104 580,70 596,70 608,58 622,70 660,70';

function shiftPolyline(points, offsetX) {
  return points
    .split(' ')
    .map((pair) => {
      const [x, y] = pair.split(',').map(Number);
      return `${x + offsetX},${y}`;
    })
    .join(' ');
}

const ECG_TRACK = `${ECG_SEGMENT} ${shiftPolyline(ECG_SEGMENT, 660)}`;

const VENT_FLOW_HALF =
  'M 0 84 C 32 84, 48 26, 86 24 C 120 22, 136 52, 162 84 C 190 114, 214 110, 248 86 L 330 84 C 362 84, 378 26, 416 24 C 450 22, 466 52, 492 84 C 520 114, 544 110, 578 86 L 660 84';

const VENT_FLOW_FULL = `${VENT_FLOW_HALF} C 692 84, 708 26, 746 24 C 780 22, 796 52, 822 84 C 850 114, 874 110, 908 86 L 990 84 C 1022 84, 1038 26, 1076 24 C 1110 22, 1126 52, 1152 84 C 1180 114, 1204 110, 1238 86 L 1320 84`;

const VENT_PRESSURE_HALF =
  'M 0 96 L 28 96 Q 48 96 62 34 L 154 32 Q 174 32 198 90 Q 222 96 260 96 L 330 96 L 358 96 Q 378 96 392 34 L 484 32 Q 504 32 528 90 Q 552 96 590 96 L 660 96';

const VENT_PRESSURE_FULL = `${VENT_PRESSURE_HALF} L 688 96 Q 708 96 722 34 L 814 32 Q 834 32 858 90 Q 882 96 920 96 L 990 96 L 1018 96 Q 1038 96 1052 34 L 1144 32 Q 1164 32 1188 90 Q 1212 96 1250 96 L 1320 96`;

export default function VitalityWaveformBg() {
  const { darkMode } = useHealthStore();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Ambient Medical Blue & Healthcare Teal Gradient Orbs */}
      <div
        className={`absolute -top-36 -left-32 h-[32rem] w-[32rem] rounded-full blur-3xl ${
          darkMode ? 'bg-[#0B5ED7]/28' : 'bg-[#0B5ED7]/18'
        }`}
      />
      <div
        className={`absolute top-[22%] -right-32 h-[34rem] w-[34rem] rounded-full blur-3xl ${
          darkMode ? 'bg-[#0D9488]/25' : 'bg-[#0D9488]/18'
        }`}
      />
      <div
        className={`absolute -bottom-36 left-1/4 h-[30rem] w-[30rem] rounded-full blur-3xl ${
          darkMode ? 'bg-sky-500/20' : 'bg-sky-400/18'
        }`}
      />

      {/* Subtle Clinical Monitor Micro-Grid */}
      <div
        className={`absolute inset-0 ${darkMode ? 'opacity-[0.35]' : 'opacity-[0.28]'}`}
        style={{
          backgroundImage: darkMode
            ? 'linear-gradient(to right, rgba(45, 212, 191, 0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.09) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(13, 148, 136, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 94, 215, 0.07) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Track 1: Upper Ventilator Pressure Plateau Waveform */}
      <div className="absolute top-[11%] left-0 h-32 w-[200%] overflow-hidden opacity-65">
        <svg
          viewBox="0 0 1320 128"
          preserveAspectRatio="none"
          className="vitality-wave-slow h-full w-full"
        >
          <defs>
            <linearGradient id="ventPressureFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={darkMode ? '#2DD4BF' : '#0D9488'} stopOpacity="0.26" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <path
            d={`${VENT_PRESSURE_FULL} L 1320 128 L 0 128 Z`}
            fill="url(#ventPressureFill)"
          />
          <path
            d={VENT_PRESSURE_FULL}
            fill="none"
            stroke={darkMode ? '#2DD4BF' : '#0D9488'}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Track 2: Primary ECG Heartbeat (P-QRS-T) on Ventilator Baseline */}
      <div className="absolute top-[42%] left-0 h-36 w-[200%] overflow-hidden opacity-80">
        <svg
          viewBox="0 0 1320 140"
          preserveAspectRatio="none"
          className="vitality-wave-fast h-full w-full"
        >
          <defs>
            <linearGradient id="ecgLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={darkMode ? '#38BDF8' : '#0B5ED7'} />
              <stop offset="50%" stopColor={darkMode ? '#2DD4BF' : '#0D9488'} />
              <stop offset="100%" stopColor={darkMode ? '#38BDF8' : '#0B5ED7'} />
            </linearGradient>
          </defs>
          <polyline
            points={ECG_TRACK}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="6"
            strokeOpacity={darkMode ? '0.28' : '0.22'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={ECG_TRACK}
            fill="none"
            stroke="url(#ecgLineGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Track 3: Lower Ventilator Airway Flow Curve */}
      <div className="absolute bottom-[9%] left-0 h-32 w-[200%] overflow-hidden opacity-65">
        <svg
          viewBox="0 0 1320 128"
          preserveAspectRatio="none"
          className="vitality-wave-mid h-full w-full"
        >
          <defs>
            <linearGradient id="ventFlowFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={darkMode ? '#38BDF8' : '#0B5ED7'} stopOpacity="0.22" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d={`${VENT_FLOW_FULL} L 1320 128 L 0 128 Z`}
            fill="url(#ventFlowFill)"
          />
          <path
            d={VENT_FLOW_FULL}
            fill="none"
            stroke={darkMode ? '#38BDF8' : '#0B5ED7'}
            strokeWidth="2.3"
            strokeOpacity="0.75"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Matte Frosted Glass Diffuser Sheet Over the Waveforms */}
      <div
        className="absolute inset-0 backdrop-blur-[3.5px]"
        style={{
          background: darkMode
            ? 'radial-gradient(circle at 20% 20%, rgba(6, 12, 24, 0.42), rgba(8, 17, 32, 0.56) 60%, rgba(7, 22, 29, 0.62))'
            : 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.42), rgba(244,250,255,0.52) 60%, rgba(236,249,246,0.56))',
        }}
      />
    </div>
  );
}
