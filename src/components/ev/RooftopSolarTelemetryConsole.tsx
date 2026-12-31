import React, { useState } from 'react';
import {
  TerminalSolarPlantTelemetry,
  TerminalSubMeterLoad,
  SolarGridConnectionStatus,
} from '../../types/rooftopSolar';
import {
  INITIAL_SOLAR_PLANTS,
  RooftopSolarService,
} from '../../services/rooftopSolarService';
import {
  Sun,
  Zap,
  Leaf,
  DollarSign,
  TrendingUp,
  Activity,
  CheckCircle2,
  Search,
  Building,
  Layers,
  Thermometer,
  Cpu,
} from 'lucide-react';

export const RooftopSolarTelemetryConsole: React.FC = () => {
  const [plants, setPlants] = useState<TerminalSolarPlantTelemetry[]>(INITIAL_SOLAR_PLANTS);
  const [selectedPlantId, setSelectedPlantId] = useState<string>('PV-MGBS-500KWP');

  const currentPlant = plants.find((p) => p.plantId === selectedPlantId) || plants[0];

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sun className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Terminal Rooftop Solar Photovoltaic SCADA & Power Sub-metering Grid
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            TSSPDEL / APCPDCL net-metering solar arrays, EV charger power sub-metering & certified green carbon credit issuance
          </p>
        </div>

        {/* Plant Switcher */}
        <div className="flex items-center space-x-2 bg-charcoal-950 p-1.5 rounded-xl border border-charcoal-800 text-xs">
          {plants.map((p) => (
            <button
              key={p.plantId}
              type="button"
              onClick={() => setSelectedPlantId(p.plantId)}
              className={`px-3 py-1.5 font-bold rounded-lg transition ${
                selectedPlantId === p.plantId
                  ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                  : 'text-charcoal-400 hover:text-ivory-100'
              }`}
            >
              {p.plantId} ({p.installedCapacityKwp} kWp)
            </button>
          ))}
        </div>
      </div>

      {/* Live Plant Telemetry KPI Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-amber-400">
            <Sun className="w-4 h-4" />
            <span className="text-[10px] uppercase font-bold">Instant Solar Power</span>
          </div>
          <div className="text-xl font-black text-ivory-100">{currentPlant.instantaneousGenerationKw} kW</div>
          <div className="text-[10px] text-charcoal-400 font-sans">
            Irradiance: {currentPlant.solarIrradianceWm2} W/m²
          </div>
        </div>

        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-emerald-400">
            <Zap className="w-4 h-4" />
            <span className="text-[10px] uppercase font-bold">Generated Today</span>
          </div>
          <div className="text-xl font-black text-emerald-400">{currentPlant.todayCumulativeGenerationKwh.toLocaleString()} kWh</div>
          <div className="text-[10px] text-charcoal-400 font-sans">
            Export to Grid: {currentPlant.gridExportCumulativeKwh} kWh
          </div>
        </div>

        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-blue-400">
            <Leaf className="w-4 h-4" />
            <span className="text-[10px] uppercase font-bold">CO2 Offset Avoided</span>
          </div>
          <div className="text-xl font-black text-blue-400">{currentPlant.carbonOffsetAvoidedTodayKg.toLocaleString()} kg</div>
          <div className="text-[10px] text-charcoal-400 font-sans">
            Avoided Emissions Factor 0.82
          </div>
        </div>

        <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-gold-400">
            <DollarSign className="w-4 h-4" />
            <span className="text-[10px] uppercase font-bold">Carbon Credits Value</span>
          </div>
          <div className="text-xl font-black text-gold-400">₹{currentPlant.co2CreditValueTodayInr.toLocaleString()}</div>
          <div className="text-[10px] text-charcoal-400 font-sans">
            @ ₹750/Ton Certified Clean Energy
          </div>
        </div>
      </div>

      {/* Terminal Grid & Sub-metering Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono text-xs">
        <div className="p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
          <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
            Discom Grid Net-Metering Status
          </h3>

          <div className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 space-y-2 text-[11px]">
            <div className="flex justify-between text-charcoal-400">
              <span>Location:</span>
              <span className="text-ivory-100 font-sans">{currentPlant.terminalLocation}</span>
            </div>
            <div className="flex justify-between text-charcoal-400">
              <span>Net-Meter Account:</span>
              <span className="text-ivory-100">{currentPlant.stateDiscomNetMeterNumber}</span>
            </div>
            <div className="flex justify-between text-charcoal-400">
              <span>Grid Mode:</span>
              <strong className="text-emerald-400">{currentPlant.gridConnectionStatus.replace(/_/g, ' ')}</strong>
            </div>
            <div className="flex justify-between text-charcoal-400">
              <span>PV Panel Surface Temp:</span>
              <span className="text-ivory-200">{currentPlant.pvPanelSurfaceTempCelsius}°C</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
          <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
            Terminal Electrical Sub-metering Allocation
          </h3>

          <div className="space-y-2">
            {currentPlant.subMeters.map((sm) => (
              <div
                key={sm.meterId}
                className="p-3 rounded-xl bg-charcoal-900 border border-charcoal-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gold-400 font-bold">{sm.meterId}</span>
                    <span className="text-ivory-100 font-sans font-bold">{sm.consumerArea}</span>
                  </div>
                  <div className="text-charcoal-400 text-[10px] mt-0.5">
                    Demand: <strong className="text-ivory-200">{sm.currentKwDemand} kW</strong> &bull; Tariff: ₹{sm.tariffPerKwhInr}/kWh
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-emerald-400 font-bold">{sm.dailyConsumptionKwh} kWh</div>
                  <div className="text-charcoal-400 text-[10px]">₹{sm.allocatedDailyCostInr.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
