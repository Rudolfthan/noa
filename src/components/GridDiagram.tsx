import { calculateGridBalance, getBatteryPercent, getVillagePowerStatus } from '../engine/gridMath';
import type { GridMode, HourlySlot } from '../types';

interface GridDiagramProps {
  slot: HourlySlot;
  mode: GridMode;
  batteryMWh: number;
  isBlackout: boolean;
  isPaused: boolean;
}

/**
 * Clean SVG hybrid microgrid schematic:
 * Left: Solar PV & Wind Turbines
 * Center-Top: Inverter/Controller + 3x3 Modular Battery Bank
 * Right: Framed Village with illuminated houses & live supply pill
 */
export function GridDiagram({ slot, mode, batteryMWh, isBlackout, isPaused }: GridDiagramProps) {
  const { netBalance } = calculateGridBalance(slot.solar, slot.wind, slot.demand);
  const batteryPercent = getBatteryPercent(batteryMWh);
  const activeCells = Math.round((batteryPercent / 100) * 9);
  const villageStatus = getVillagePowerStatus(mode, slot, batteryMWh, isBlackout);

  const solarActive = slot.solar > 0 && !isBlackout;
  const windActive = slot.wind > 0 && !isBlackout;
  const isCharging = mode === 'CHARGE' && netBalance > 0 && !isBlackout;
  const isDischarging = mode === 'SUPPLY' && netBalance < 0 && !isBlackout && batteryMWh >= Math.abs(netBalance);
  const isDeficitUncovered = netBalance < 0 && mode !== 'SUPPLY';
  const housesLit = !isBlackout && !isDeficitUncovered;

  // Higher wind MW produces a faster turbine blade rotation (shorter duration).
  const turbineDurationSec =
    slot.wind <= 0 ? 0 : Math.max(0.8, Number((6 - slot.wind * 0.16).toFixed(2)));

  const badgeColors = {
    healthy: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300',
    charging: 'border-sky-500/50 bg-sky-500/15 text-sky-300',
    warning: 'border-amber-500/60 bg-amber-500/15 text-amber-300',
    blackout: 'border-red-500/60 bg-red-500/15 text-red-300',
  }[villageStatus.tone];

  const batteryCellColor =
    batteryPercent <= 15
      ? '#EF4444'
      : batteryPercent <= 30
        ? '#F59E0B'
        : '#10B981';

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-[#1E293B] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium tracking-wider text-slate-400 uppercase">
          Live Microgrid Topology
        </span>
        <span className="font-mono text-xs tabular-nums text-slate-400">
          Net Balance:{' '}
          <strong
            className={
              netBalance > 0
                ? 'text-emerald-400'
                : netBalance < 0
                  ? 'text-amber-400'
                  : 'text-slate-200'
            }
          >
            {netBalance > 0 ? `+${netBalance}` : netBalance} MW
          </strong>
        </span>
      </div>

      <svg
        viewBox="0 0 820 370"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Karoo hybrid clean-energy grid diagram"
      >
        {/* Background schematic grid */}
        <defs>
          <pattern id="schematic-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#334155"
              strokeWidth="0.5"
              strokeOpacity="0.28"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="820" height="370" rx="10" fill="#0F172A" />
        <rect x="0" y="0" width="820" height="370" rx="10" fill="url(#schematic-grid)" />

        {/* === POWER LINES (animated dashed paths) === */}
        {/* Solar -> Inverter */}
        <path
          d="M 188 100 L 295 100 L 295 210 L 340 210"
          fill="none"
          stroke={solarActive ? '#F59E0B' : '#334155'}
          strokeWidth={solarActive ? 2.5 : 1.5}
          strokeDasharray="6 6"
          className={solarActive && !isPaused ? 'animate-dash-flow' : undefined}
        />

        {/* Wind -> Inverter */}
        <path
          d="M 188 265 L 295 265 L 295 230 L 340 230"
          fill="none"
          stroke={windActive ? '#38BDF8' : '#334155'}
          strokeWidth={windActive ? 2.5 : 1.5}
          strokeDasharray="6 6"
          className={windActive && !isPaused ? 'animate-dash-flow' : undefined}
        />

        {/* Inverter <-> 3x3 Battery Bank */}
        <path
          d="M 410 176 L 410 138"
          fill="none"
          stroke={
            isCharging ? '#10B981' : isDischarging ? '#F59E0B' : '#475569'
          }
          strokeWidth={isCharging || isDischarging ? 3 : 1.5}
          strokeDasharray="5 5"
          className={
            !isPaused && isCharging
              ? 'animate-dash-flow'
              : !isPaused && isDischarging
                ? 'animate-dash-flow-reverse'
                : undefined
          }
        />

        {/* Inverter -> Village */}
        <path
          d="M 480 220 L 555 220"
          fill="none"
          stroke={
            isBlackout
              ? '#475569'
              : isDeficitUncovered
                ? '#EF4444'
                : '#10B981'
          }
          strokeWidth={isBlackout ? 1.5 : 3}
          strokeDasharray="6 6"
          className={!isBlackout && !isPaused ? 'animate-dash-flow' : undefined}
        />

        {/* === LEFT TOP: SOLAR PANELS === */}
        <g transform="translate(26, 42)">
          <rect
            width="162"
            height="112"
            rx="10"
            fill="#1E293B"
            stroke={solarActive ? '#F59E0B' : '#334155'}
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="22"
            fill="#94A3B8"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            SOLAR PV
          </text>
          <text
            x="148"
            y="22"
            textAnchor="end"
            fill={solarActive ? '#FBBF24' : '#64748B'}
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {slot.solar} MW
          </text>

          {/* 2 minimalist tilted solar panels */}
          {[0, 1].map((panelIdx) => (
            <g key={panelIdx} transform={`translate(${22 + panelIdx * 62}, 36)`}>
              <polygon
                points="6,0 56,0 48,48 0,48"
                fill={solarActive ? '#1D4ED8' : '#0F172A'}
                fillOpacity={solarActive ? 0.55 : 0.9}
                stroke={solarActive ? '#60A5FA' : '#475569'}
                strokeWidth="1.2"
              />
              <line x1="20" y1="0" x2="14" y2="48" stroke="#334155" strokeWidth="1" />
              <line x1="38" y1="0" x2="32" y2="48" stroke="#334155" strokeWidth="1" />
              <line x1="3" y1="24" x2="52" y2="24" stroke="#334155" strokeWidth="1" />
              <line x1="24" y1="48" x2="24" y2="60" stroke="#475569" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* === LEFT BOTTOM: WIND TURBINES === */}
        <g transform="translate(26, 198)">
          <rect
            width="162"
            height="130"
            rx="10"
            fill="#1E293B"
            stroke={windActive ? '#38BDF8' : '#334155'}
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="22"
            fill="#94A3B8"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            WIND FARM
          </text>
          <text
            x="148"
            y="22"
            textAnchor="end"
            fill={windActive ? '#38BDF8' : '#64748B'}
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {slot.wind} MW
          </text>

          {/* 2 minimalist wind turbines */}
          {[
            { x: 54, y: 66, scale: 1 },
            { x: 114, y: 72, scale: 0.85 },
          ].map((turbine, idx) => (
            <g key={idx} transform={`translate(${turbine.x}, ${turbine.y}) scale(${turbine.scale})`}>
              {/* Tower */}
              <line x1="0" y1="0" x2="0" y2="46" stroke="#64748B" strokeWidth="2.4" />
              <line x1="-10" y1="46" x2="10" y2="46" stroke="#475569" strokeWidth="2" />
              {/* Rotating 3-blade rotor */}
              <g
                className={windActive && !isPaused ? 'animate-turbine-spin' : undefined}
                style={
                  windActive && !isPaused
                    ? { animationDuration: `${turbineDurationSec}s` }
                    : undefined
                }
              >
                {[0, 120, 240].map((angle) => (
                  <g key={angle} transform={`rotate(${angle})`}>
                    <path
                      d="M -1.5 0 L 0 -27 L 2 0 Z"
                      fill={windActive ? '#E2E8F0' : '#64748B'}
                    />
                  </g>
                ))}
                <circle r="3.2" fill={windActive ? '#38BDF8' : '#475569'} />
              </g>
            </g>
          ))}
        </g>

        {/* === CENTER-TOP: 3x3 MODULAR BATTERY BANK === */}
        <g transform="translate(332, 24)">
          <rect
            width="156"
            height="114"
            rx="10"
            fill="#1E293B"
            stroke={isCharging ? '#10B981' : isDischarging ? '#F59E0B' : '#334155'}
            strokeWidth="1.2"
          />
          <text
            x="12"
            y="20"
            fill="#94A3B8"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            BATTERY BANK
          </text>
          <text
            x="144"
            y="20"
            textAnchor="end"
            fill="#F1F5F9"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {batteryMWh} MWh
          </text>

          {/* 3x3 cells lit proportionally to battery % */}
          {Array.from({ length: 9 }).map((_, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            // Fill from bottom-left to top-right visually by reversing row index
            const visualRow = 2 - row;
            const isLit = index < activeCells;
            return (
              <rect
                key={index}
                x={20 + col * 40}
                y={32 + visualRow * 24}
                width="34"
                height="18"
                rx="4"
                fill={isLit ? batteryCellColor : '#0F172A'}
                fillOpacity={isLit ? 0.85 : 1}
                stroke={isLit ? batteryCellColor : '#334155'}
                strokeWidth="1"
              />
            );
          })}
        </g>

        {/* === CENTER: INVERTER / CONTROLLER === */}
        <g transform="translate(340, 176)">
          <rect
            width="140"
            height="86"
            rx="10"
            fill="#1E293B"
            stroke="#475569"
            strokeWidth="1.3"
          />
          <text
            x="70"
            y="24"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            INVERTER / CTRL
          </text>
          <rect x="20" y="34" width="100" height="22" rx="5" fill="#0F172A" stroke="#334155" />
          <text
            x="70"
            y="49"
            textAnchor="middle"
            fill={
              mode === 'CHARGE'
                ? '#34D399'
                : mode === 'SUPPLY'
                  ? '#FBBF24'
                  : '#38BDF8'
            }
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {mode}
          </text>
          <text
            x="70"
            y="74"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="10"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {slot.solar + slot.wind} MW IN · {slot.demand} MW OUT
          </text>
        </g>

        {/* === CENTER-RIGHT: FRAMED VILLAGE CARD === */}
        <g transform="translate(555, 76)">
          <rect
            width="238"
            height="244"
            rx="12"
            fill="#1E293B"
            stroke={isBlackout ? '#EF4444' : isDeficitUncovered ? '#F59E0B' : '#475569'}
            strokeWidth="1.4"
          />
          <text
            x="16"
            y="24"
            fill="#E2E8F0"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.1em"
          >
            VILLAGE
          </text>
          <text
            x="222"
            y="24"
            textAnchor="end"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {slot.demand} MW
          </text>

          {/* Ground horizon */}
          <line x1="18" y1="168" x2="220" y2="168" stroke="#334155" strokeWidth="1.5" />

          {/* 3 Minimalist Karoo Houses */}
          {[
            { x: 26, y: 112, w: 50, h: 56 },
            { x: 92, y: 98, w: 56, h: 70 },
            { x: 162, y: 116, w: 48, h: 52 },
          ].map((house, idx) => (
            <g key={idx} transform={`translate(${house.x}, ${house.y})`}>
              {/* Roof */}
              <polygon
                points={`-4,18 ${house.w / 2},0 ${house.w + 4},18`}
                fill="#334155"
                stroke="#475569"
                strokeWidth="1"
              />
              {/* Walls */}
              <rect
                x="0"
                y="18"
                width={house.w}
                height={house.h - 18}
                fill="#0F172A"
                stroke="#475569"
                strokeWidth="1"
              />
              {/* Lit or dark windows */}
              <rect
                x="8"
                y="26"
                width="11"
                height="11"
                rx="1.5"
                fill={housesLit ? '#FBBF24' : '#1E293B'}
              />
              <rect
                x={house.w - 19}
                y="26"
                width="11"
                height="11"
                rx="1.5"
                fill={housesLit ? '#FBBF24' : '#1E293B'}
              />
            </g>
          ))}

          {/* ForeignObject for crisp Tailwind pill badge */}
          <foreignObject x="12" y="184" width="214" height="46">
            <div className="flex h-full w-full items-center justify-center">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-center font-mono text-[10px] font-semibold tracking-wide ${badgeColors}`}
              >
                {villageStatus.label}
              </span>
            </div>
          </foreignObject>
        </g>
      </svg>
    </div>
  );
}
