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
  const isDischarging =
    mode === 'SUPPLY' && netBalance < 0 && !isBlackout && batteryMWh >= Math.abs(netBalance);
  const isDeficitUncovered = netBalance < 0 && mode !== 'SUPPLY';
  const housesLit = !isBlackout && !isDeficitUncovered;

  // Higher wind MW produces a faster turbine blade rotation (shorter duration).
  const turbineDurationSec =
    slot.wind <= 0 ? 0 : Math.max(0.8, Number((6 - slot.wind * 0.16).toFixed(2)));

  const badgeColors = {
    healthy: 'border-[#00C2A8]/50 bg-[#00C2A8]/10 text-[#00C2A8]',
    charging: 'border-[#00C2A8]/60 bg-[#00C2A8]/15 text-[#00C2A8]',
    warning: 'border-amber-500/60 bg-amber-500/10 text-amber-400',
    blackout: 'border-red-500/60 bg-red-500/10 text-red-400',
  }[villageStatus.tone];

  const batteryCellColor =
    batteryPercent <= 15
      ? '#EF4444'
      : batteryPercent <= 30
        ? '#F59E0B'
        : '#00C2A8';

  return (
    <div className="flex h-full flex-col justify-between bg-[#15181E] p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
          Live Microgrid Topology
        </span>
        <span className="font-mono text-xs tabular-nums text-zinc-400">
          Net Balance:{' '}
          <strong
            className={
              netBalance > 0
                ? 'text-[#00C2A8]'
                : netBalance < 0
                  ? 'text-amber-400'
                  : 'text-zinc-200'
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
        aria-label="Springbok Town hybrid clean-energy grid diagram"
      >
        {/* Background schematic grid */}
        <defs>
          <pattern id="schematic-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#262B34"
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="820" height="370" rx="6" fill="#0D0F12" />
        <rect x="0" y="0" width="820" height="370" rx="6" fill="url(#schematic-grid)" />

        {/* === POWER LINES (animated dashed paths) === */}
        {/* Solar -> Inverter */}
        <path
          d="M 188 100 L 295 100 L 295 210 L 340 210"
          fill="none"
          stroke={solarActive ? '#F59E0B' : '#262B34'}
          strokeWidth={solarActive ? 2.5 : 1.5}
          strokeDasharray="6 6"
          className={solarActive && !isPaused ? 'animate-dash-flow' : undefined}
        />

        {/* Wind -> Inverter */}
        <path
          d="M 188 265 L 295 265 L 295 230 L 340 230"
          fill="none"
          stroke={windActive ? '#00C2A8' : '#262B34'}
          strokeWidth={windActive ? 2.5 : 1.5}
          strokeDasharray="6 6"
          className={windActive && !isPaused ? 'animate-dash-flow' : undefined}
        />

        {/* Inverter <-> 3x3 Battery Bank */}
        <path
          d="M 410 176 L 410 138"
          fill="none"
          stroke={isCharging ? '#00C2A8' : isDischarging ? '#F59E0B' : '#343B47'}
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
              ? '#343B47'
              : isDeficitUncovered
                ? '#EF4444'
                : '#00C2A8'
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
            rx="6"
            fill="#15181E"
            stroke={solarActive ? '#F59E0B' : '#262B34'}
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="22"
            fill="#A1A1AA"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            SOLAR PV
          </text>
          <text
            x="148"
            y="22"
            textAnchor="end"
            fill={solarActive ? '#F59E0B' : '#52525B'}
            fontSize="12"
            fontWeight="600"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            {slot.solar} MW
          </text>

          {/* 2 minimalist tilted solar panels */}
          {[0, 1].map((panelIdx) => (
            <g key={panelIdx} transform={`translate(${22 + panelIdx * 62}, 36)`}>
              <polygon
                points="6,0 56,0 48,48 0,48"
                fill={solarActive ? '#F59E0B' : '#0D0F12'}
                fillOpacity={solarActive ? 0.16 : 0.95}
                stroke={solarActive ? '#F59E0B' : '#343B47'}
                strokeWidth="1.2"
              />
              <line x1="20" y1="0" x2="14" y2="48" stroke="#262B34" strokeWidth="1" />
              <line x1="38" y1="0" x2="32" y2="48" stroke="#262B34" strokeWidth="1" />
              <line x1="3" y1="24" x2="52" y2="24" stroke="#262B34" strokeWidth="1" />
              <line x1="24" y1="48" x2="24" y2="60" stroke="#343B47" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* === LEFT BOTTOM: WIND TURBINES === */}
        <g transform="translate(26, 198)">
          <rect
            width="162"
            height="130"
            rx="6"
            fill="#15181E"
            stroke={windActive ? '#00C2A8' : '#262B34'}
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="22"
            fill="#A1A1AA"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            WIND FARM
          </text>
          <text
            x="148"
            y="22"
            textAnchor="end"
            fill={windActive ? '#00C2A8' : '#52525B'}
            fontSize="12"
            fontWeight="600"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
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
              <line x1="0" y1="0" x2="0" y2="46" stroke="#52525B" strokeWidth="2.4" />
              <line x1="-10" y1="46" x2="10" y2="46" stroke="#343B47" strokeWidth="2" />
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
                      fill={windActive ? '#E4E4E7' : '#52525B'}
                    />
                  </g>
                ))}
                <circle r="3.2" fill={windActive ? '#00C2A8' : '#343B47'} />
              </g>
            </g>
          ))}
        </g>

        {/* === CENTER-TOP: 3x3 MODULAR BATTERY BANK === */}
        <g transform="translate(332, 24)">
          <rect
            width="156"
            height="114"
            rx="6"
            fill="#15181E"
            stroke={isCharging ? '#00C2A8' : isDischarging ? '#F59E0B' : '#262B34'}
            strokeWidth="1.2"
          />
          <text
            x="12"
            y="20"
            fill="#A1A1AA"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            BATTERY
          </text>
          <text
            x="144"
            y="20"
            textAnchor="end"
            fill="#F4F4F5"
            fontSize="11"
            fontWeight="600"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            {batteryMWh} MWh
          </text>

          {/* 3x3 cells lit proportionally to battery % */}
          {Array.from({ length: 9 }).map((_, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            const visualRow = 2 - row;
            const isLit = index < activeCells;
            return (
              <rect
                key={index}
                x={20 + col * 40}
                y={32 + visualRow * 24}
                width="34"
                height="18"
                rx="3"
                fill={isLit ? batteryCellColor : '#0D0F12'}
                fillOpacity={isLit ? 0.85 : 1}
                stroke={isLit ? batteryCellColor : '#262B34'}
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
            rx="6"
            fill="#15181E"
            stroke="#343B47"
            strokeWidth="1.2"
          />
          <text
            x="70"
            y="24"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.08em"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            INVERTER / CTRL
          </text>
          <rect x="20" y="34" width="100" height="22" rx="4" fill="#0D0F12" stroke="#262B34" />
          <text
            x="70"
            y="49"
            textAnchor="middle"
            fill={
              mode === 'CHARGE'
                ? '#00C2A8'
                : mode === 'SUPPLY'
                  ? '#F59E0B'
                  : '#E4E4E7'
            }
            fontSize="11"
            fontWeight="600"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            {mode}
          </text>
          <text
            x="70"
            y="74"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            {slot.solar + slot.wind} MW IN · {slot.demand} MW OUT
          </text>
        </g>

        {/* === CENTER-RIGHT: FRAMED VILLAGE CARD === */}
        <g transform="translate(555, 76)">
          <rect
            width="238"
            height="244"
            rx="6"
            fill="#15181E"
            stroke={isBlackout ? '#EF4444' : isDeficitUncovered ? '#F59E0B' : '#343B47'}
            strokeWidth="1.3"
          />
          <text
            x="16"
            y="24"
            fill="#E4E4E7"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.1em"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            SPRINGBOK TOWN
          </text>
          <text
            x="222"
            y="24"
            textAnchor="end"
            fill="#A1A1AA"
            fontSize="11"
            fontFamily="IBM Plex Mono, ui-monospace, monospace"
          >
            {slot.demand} MW
          </text>

          {/* Ground horizon */}
          <line x1="18" y1="168" x2="220" y2="168" stroke="#262B34" strokeWidth="1.5" />

          {/* 3 Minimalist Springbok Houses */}
          {[
            { x: 26, y: 112, w: 50, h: 56 },
            { x: 92, y: 98, w: 56, h: 70 },
            { x: 162, y: 116, w: 48, h: 52 },
          ].map((house, idx) => (
            <g key={idx} transform={`translate(${house.x}, ${house.y})`}>
              {/* Roof */}
              <polygon
                points={`-4,18 ${house.w / 2},0 ${house.w + 4},18`}
                fill="#262B34"
                stroke="#343B47"
                strokeWidth="1"
              />
              {/* Walls */}
              <rect
                x="0"
                y="18"
                width={house.w}
                height={house.h - 18}
                fill="#0D0F12"
                stroke="#343B47"
                strokeWidth="1"
              />
              {/* Lit or dark windows */}
              <rect
                x="8"
                y="26"
                width="11"
                height="11"
                rx="1.5"
                fill={housesLit ? '#F59E0B' : '#15181E'}
              />
              <rect
                x={house.w - 19}
                y="26"
                width="11"
                height="11"
                rx="1.5"
                fill={housesLit ? '#F59E0B' : '#15181E'}
              />
            </g>
          ))}

          {/* Status tag */}
          <foreignObject x="12" y="184" width="214" height="46">
            <div className="flex h-full w-full items-center justify-center">
              <span
                className={`inline-flex items-center rounded-md border px-2.5 py-1 text-center font-mono text-[10px] font-medium tracking-wide ${badgeColors}`}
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
