import React, { useState } from 'react';
import {
  EvChargingDispenser,
  BusBatteryTelemetry,
  EvChargingSessionLog,
  DepotGridSubstationTelemetry,
  ChargerGunStatus,
} from '../../types/evCharging';
import {
  INITIAL_DISPENSERS,
  INITIAL_BATTERY_TELEMETRY,
  INITIAL_SUBSTATION_TELEMETRY,
  INITIAL_CHARGING_LOGS,
  EvChargingService,
} from '../../services/evChargingService';
import {
  Zap,
  BatteryCharging,
  Battery,
  ShieldCheck,
  AlertTriangle,
  Play,
  CheckCircle2,
  RefreshCw,
  Gauge,
  Sun,
  Activity,
  DollarSign,
  Power,
  Flame,
} from 'lucide-react';

export const EvChargingTelemetryManager: React.FC = () => {
  const [dispensers, setDispensers] = useState<EvChargingDispenser[]>(INITIAL_DISPENSERS);
  const [batteryFleet, setBatteryFleet] = useState<BusBatteryTelemetry[]>(INITIAL_BATTERY_TELEMETRY);
  const [substation, setSubstation] = useState<DepotGridSubstationTelemetry>(INITIAL_SUBSTATION_TELEMETRY);
  const [sessionLogs, setSessionLogs] = useState<EvChargingSessionLog[]>(INITIAL_CHARGING_LOGS);
  const [activeTab, setActiveTab] = useState<'bays' | 'fleet_battery' | 'new_session' | 'substation'>('bays');

  // New Session Form State
  const [selectedBusNumber, setSelectedBusNumber] = useState('TS 09 EA 4402');
  const [selectedDispenserId, setSelectedDispenserId] = useState('dsp-01');
  const [selectedGunId, setSelectedGunId] = useState('gun-1b');
  const [targetSoc, setTargetSoc] = useState(90);
  const [operatorName, setOperatorName] = useState('K. Jagadish (HT Electrical Tech)');
  const [sessionFeedback, setSessionFeedback] = useState<string | null>(null);

  const currentBus = batteryFleet.find((b) => b.busVehicleNumber === selectedBusNumber) || batteryFleet[0];
  const currentDispenser = dispensers.find((d) => d.dispenserId === selectedDispenserId) || dispensers[0];
  const currentGun = currentDispenser.guns.find((g) => g.gunId === selectedGunId) || currentDispenser.guns[0];

  const durationEstimate = EvChargingService.calculateChargingDuration(
    currentBus.nominalCapacityKwh,
    currentBus.stateOfChargePercent,
    Number(targetSoc),
    currentGun.maxOutputKw
  );

  const handleStartSession = (e: React.FormEvent) => {
    e.preventDefault();
    const receiptNum = `EV-RCPT-2026-08${Math.floor(10 + Math.random() * 90)}`;

    const newLog: EvChargingSessionLog = {
      id: `session-${Date.now()}`,
      sessionReceiptNumber: receiptNum,
      dispenserBay: currentDispenser.dispenserBayNumber,
      gunLabel: currentGun.gunLabel,
      busVehicleNumber: selectedBusNumber,
      startSocPercent: currentBus.stateOfChargePercent,
      endSocPercent: Number(targetSoc),
      energyDeliveredKwh: durationEstimate.energyRequiredKwh,
      peakChargingRateKw: currentGun.maxOutputKw,
      tariffPerKwhInr: substation.tariffRatePerKwhInr,
      totalCostInr: durationEstimate.estimatedCostInr,
      startTime: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      endTime: 'In Progress (Active Fast Charge)',
      dispenserOperatorName: operatorName,
    };

    setSessionLogs([newLog, ...sessionLogs]);

    // Update gun state to DC_FAST_CHARGING_ACTIVE
    setDispensers(
      dispensers.map((d) => {
        if (d.dispenserId === selectedDispenserId) {
          return {
            ...d,
            guns: d.guns.map((g) =>
              g.gunId === selectedGunId
                ? {
                    ...g,
                    gunStatus: 'DC_FAST_CHARGING_ACTIVE',
                    pluggedVehicleNumber: selectedBusNumber,
                    currentOutputKw: g.maxOutputKw * 0.85,
                    voltageOutputV: 680,
                    currentAmperesA: Math.round((g.maxOutputKw * 850) / 680),
                  }
                : g
            ),
          };
        }
        return d;
      })
    );

    // Update substation demand
    setSubstation({
      ...substation,
      currentRealDemandKw: substation.currentRealDemandKw + currentGun.maxOutputKw * 0.85,
    });

    setSessionFeedback(`Charging session engaged successfully! Dispenser ${currentDispenser.dispenserBayNumber} delivering fast charge to ${selectedBusNumber}. Estimated completion: ${durationEstimate.durationMinutes} mins.`);
  };

  const handleStopSession = (dispenserId: string, gunId: string) => {
    setDispensers(
      dispensers.map((d) => {
        if (d.dispenserId === dispenserId) {
          return {
            ...d,
            guns: d.guns.map((g) =>
              g.gunId === gunId
                ? {
                    ...g,
                    gunStatus: 'AVAILABLE_STANDBY',
                    pluggedVehicleNumber: undefined,
                    currentOutputKw: 0,
                    voltageOutputV: 0,
                    currentAmperesA: 0,
                  }
                : g
            ),
          };
        }
        return d;
      })
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h2 className="text-base font-bold text-ivory-100">
              Intercity Electric Bus (EV) Charging SCADA & High-Voltage Battery Telemetry
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Delta & ABB 240kW/360kW CCS-2 dual-gun dispensers, 422 kWh LFP battery packs & 11kV depot grid substation
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('bays'); setSessionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'bays'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Charging Bays ({dispensers.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('fleet_battery'); setSessionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'fleet_battery'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            EV Fleet Battery Telemetry ({batteryFleet.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('new_session'); setSessionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'new_session'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Play className="w-3.5 h-3.5 text-emerald-400" />
            <span>Engage Fast Charge</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('substation'); setSessionFeedback(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'substation'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            11kV Grid Substation
          </button>
        </div>
      </div>

      {/* VIEW 1: Charging Bays Radar */}
      {activeTab === 'bays' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {dispensers.map((dispenser) => (
            <div
              key={dispenser.dispenserId}
              className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs"
            >
              <div className="flex items-start justify-between border-b border-charcoal-850 pb-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-emerald-400">{dispenser.dispenserBayNumber}</span>
                    <span className="text-[10px] text-charcoal-500">&bull; {dispenser.inputGridPhase}</span>
                  </div>
                  <h4 className="text-sm font-bold text-ivory-100 mt-1">{dispenser.dispenserName}</h4>
                </div>

                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-800">
                  {dispenser.operatingStatus}
                </span>
              </div>

              {/* Guns List */}
              <div className="space-y-3">
                {dispenser.guns.map((gun) => (
                  <div
                    key={gun.gunId}
                    className={`p-3.5 rounded-xl border transition ${
                      gun.gunStatus === 'DC_FAST_CHARGING_ACTIVE'
                        ? 'bg-emerald-950/20 border-emerald-700/60'
                        : 'bg-charcoal-900 border-charcoal-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Zap className={`w-4 h-4 ${gun.gunStatus === 'DC_FAST_CHARGING_ACTIVE' ? 'text-emerald-400 animate-bounce' : 'text-charcoal-500'}`} />
                        <span className="font-bold text-ivory-100">{gun.gunLabel}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        gun.gunStatus === 'DC_FAST_CHARGING_ACTIVE'
                          ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-600'
                          : 'bg-charcoal-800 text-charcoal-300'
                      }`}>
                        {gun.gunStatus.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-3 pt-2 border-t border-charcoal-800 text-[11px]">
                      <div>
                        <span className="text-charcoal-400 block text-[10px]">Real Power</span>
                        <strong className="text-emerald-400">{gun.currentOutputKw} kW</strong>
                      </div>
                      <div>
                        <span className="text-charcoal-400 block text-[10px]">Pack Voltage</span>
                        <strong className="text-ivory-100">{gun.voltageOutputV} V</strong>
                      </div>
                      <div>
                        <span className="text-charcoal-400 block text-[10px]">Current</span>
                        <strong className="text-ivory-100">{gun.currentAmperesA} A</strong>
                      </div>
                    </div>

                    {gun.pluggedVehicleNumber && (
                      <div className="mt-2.5 p-2 rounded-lg bg-charcoal-950 border border-charcoal-800 flex items-center justify-between text-[11px]">
                        <div>
                          <span className="text-charcoal-400">Connected Coach: </span>
                          <strong className="text-gold-400">{gun.pluggedVehicleNumber}</strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleStopSession(dispenser.dispenserId, gun.gunId)}
                          className="px-2.5 py-1 rounded bg-red-950 hover:bg-red-900 text-red-400 text-[10px] font-bold border border-red-800"
                        >
                          Terminate
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-[10px] text-charcoal-500 pt-2 border-t border-charcoal-850">
                <span>Sub-Meter: {dispenser.gridMeterReadingKwh.toLocaleString()} kWh</span>
                <span>Max Capacity: {dispenser.peakPowerRatingKw} kW</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: EV Fleet Battery Health Grid */}
      {activeTab === 'fleet_battery' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          {batteryFleet.map((bus) => {
            const health = EvChargingService.getBatteryHealthStatus(bus.stateOfHealthPercent);
            return (
              <div
                key={bus.busVehicleNumber}
                className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between border-b border-charcoal-850 pb-2">
                  <div>
                    <span className="text-xs font-bold text-emerald-400">{bus.packChemistry.replace(/_/g, ' ')}</span>
                    <h4 className="text-base font-bold text-ivory-100 mt-0.5">{bus.busVehicleNumber}</h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${health.badgeColor}`}>
                    {bus.stateOfHealthPercent}% SoH
                  </span>
                </div>

                {/* State of Charge Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-charcoal-400">State of Charge (SoC):</span>
                    <strong className="text-emerald-400">{bus.stateOfChargePercent}%</strong>
                  </div>
                  <div className="w-full bg-charcoal-900 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        bus.stateOfChargePercent > 50
                          ? 'bg-emerald-500'
                          : bus.stateOfChargePercent > 25
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${bus.stateOfChargePercent}%` }}
                    />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-charcoal-400">
                    <span>Highway Range Remaining:</span>
                    <strong className="text-gold-400">{bus.estimatedHighwayRangeKm} KM</strong>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Pack Voltage:</span>
                    <span className="text-ivory-100">{bus.packVoltageV} V</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Cell Thermal Range:</span>
                    <span className="text-ivory-100">{bus.minCellTemperatureC}°C - {bus.maxCellTemperatureC}°C</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>BMS Isolation Resistance:</span>
                    <span className="text-emerald-400 font-bold">{bus.bmsIsolationResistanceMegaOhms} MΩ (Safe)</span>
                  </div>
                  <div className="flex justify-between text-charcoal-400">
                    <span>Regen Braking Harvest:</span>
                    <span className="text-emerald-400 font-bold">+{bus.regenerativeBrakingHarvestTodayKwh} kWh</span>
                  </div>
                </div>

                <div className="text-[10px] text-charcoal-500 font-sans pt-1">
                  {health.description}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: Engage Fast Charge Form */}
      {activeTab === 'new_session' && (
        <form onSubmit={handleStartSession} className="space-y-6">
          {sessionFeedback && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>CHARGING DISPATCH CONFIRMED</span>
              </div>
              <p>{sessionFeedback}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Vehicle & Charger Dispenser Port Selection
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Select Electric Coach</label>
                <select
                  value={selectedBusNumber}
                  onChange={(e) => setSelectedBusNumber(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {batteryFleet.map((b) => (
                    <option key={b.busVehicleNumber} value={b.busVehicleNumber}>
                      {b.busVehicleNumber} &bull; Current SoC: {b.stateOfChargePercent}% ({b.packChemistry})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Select Dispenser</label>
                  <select
                    value={selectedDispenserId}
                    onChange={(e) => setSelectedDispenserId(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  >
                    {dispensers.map((d) => (
                      <option key={d.dispenserId} value={d.dispenserId}>
                        {d.dispenserBayNumber} ({d.peakPowerRatingKw}kW)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-charcoal-400 mb-1">Select Dispenser Gun</label>
                  <select
                    value={selectedGunId}
                    onChange={(e) => setSelectedGunId(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                  >
                    {currentDispenser.guns.map((g) => (
                      <option key={g.gunId} value={g.gunId}>
                        {g.gunLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">
                  Target State of Charge: <strong className="text-emerald-400">{targetSoc}%</strong>
                </label>
                <input
                  type="range"
                  min={Math.max(currentBus.stateOfChargePercent + 5, 50)}
                  max={100}
                  step={5}
                  value={targetSoc}
                  onChange={(e) => setTargetSoc(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-charcoal-500 font-mono mt-1">
                  <span>Current: {currentBus.stateOfChargePercent}%</span>
                  <span>Target: {targetSoc}% (Standard Intercity: 90%)</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Electrical Substation Technician</label>
                <input
                  type="text"
                  value={operatorName}
                  onChange={(e) => setOperatorName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-4 font-mono text-xs">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Charging Session Profile & Energy Cost Estimate
              </h3>

              <div className="p-4 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2">
                <div className="flex justify-between text-charcoal-400">
                  <span>Energy Required:</span>
                  <strong className="text-emerald-400 text-sm">{durationEstimate.energyRequiredKwh} kWh</strong>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>Dispenser Peak Output:</span>
                  <strong className="text-ivory-100">{currentGun.maxOutputKw} kW</strong>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>Estimated Fast Charge Duration:</span>
                  <strong className="text-gold-400 text-sm">{durationEstimate.durationMinutes} Minutes</strong>
                </div>

                <div className="flex justify-between text-charcoal-400">
                  <span>Depot HT Tariff Slab:</span>
                  <span className="text-ivory-200">₹{substation.tariffRatePerKwhInr}/kWh ({substation.tariffSlabActive})</span>
                </div>

                <div className="pt-2 border-t border-charcoal-800 flex justify-between text-emerald-400 font-bold">
                  <span>Estimated Session Cost:</span>
                  <span className="text-base">₹{durationEstimate.estimatedCostInr.toLocaleString()}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-charcoal-900/60 border border-charcoal-800 text-[11px] font-sans text-charcoal-300">
                <strong>CC-CV Thermal Safety:</strong> Constant Current (CC) fast mode applies up to 80% SoC, automatically throttling to Constant Voltage (CV) cell-balancing trickle mode to preserve battery life and prevent thermal runaway.
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-ivory-100 font-bold text-xs shadow-md transition flex items-center justify-center space-x-2"
              >
                <Zap className="w-4 h-4 text-gold-400" />
                <span>Initiate High-Voltage Fast Charging Handshake</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* VIEW 4: Substation Power Monitor */}
      {activeTab === 'substation' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
              <span className="text-[10px] text-charcoal-400 uppercase">Sanctioned Demand</span>
              <div className="text-xl font-bold text-ivory-100">{substation.sanctionedContractDemandKva} kVA</div>
              <span className="text-[10px] text-charcoal-500 font-sans">11kV Dedicated Feeder</span>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-emerald-800/60 space-y-1">
              <span className="text-[10px] text-emerald-400 uppercase">Current Real Load</span>
              <div className="text-xl font-bold text-emerald-400">{substation.currentRealDemandKw} kW</div>
              <span className="text-[10px] text-charcoal-500 font-sans">PF: {substation.powerFactor} (Optimal)</span>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-amber-800/60 space-y-1">
              <span className="text-[10px] text-amber-400 uppercase">Rooftop Solar PV</span>
              <div className="text-xl font-bold text-amber-400">+{substation.solarRooftopSolarGenerationKw} kW</div>
              <span className="text-[10px] text-charcoal-500 font-sans">Zero-Emission Solar Offset</span>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-gold-500/30 space-y-1">
              <span className="text-[10px] text-gold-400 uppercase">Active Tariff Slab</span>
              <div className="text-base font-bold text-gold-400">₹{substation.tariffRatePerKwhInr} / kWh</div>
              <span className="text-[10px] text-charcoal-400 font-sans">{substation.tariffSlabActive}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-2">
            <h4 className="text-xs font-bold text-gold-400 uppercase">Recent Depot Fast Charging Session Receipts</h4>
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {sessionLogs.map((log) => (
                <div key={log.id} className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800 flex justify-between items-center text-[11px]">
                  <div>
                    <span className="text-gold-400 font-bold">{log.sessionReceiptNumber}</span>
                    <span className="text-charcoal-400 ml-2">&bull; {log.busVehicleNumber} &bull; {log.dispenserBay}</span>
                    <div className="text-[10px] text-charcoal-500 font-sans mt-0.5">Operator: {log.dispenserOperatorName}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-bold">₹{log.totalCostInr.toLocaleString()}</span>
                    <div className="text-[10px] text-charcoal-400">{log.energyDeliveredKwh} kWh &bull; {log.startSocPercent}% $\rightarrow$ {log.endSocPercent}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
