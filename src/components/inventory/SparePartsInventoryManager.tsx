import React, { useState } from 'react';
import { useStore } from '../../hooks/useStore';
import { SparePartItem, StoreIssueSlip, VendorPurchaseOrder } from '../../types/inventory';
import { DepotInventoryService } from '../../services/inventoryService';
import { 
  Package, 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Plus, 
  ArrowRight, 
  Building2, 
  TrendingDown, 
  Clock, 
  Truck, 
  FileText, 
  Barcode,
  Layers,
  ShieldAlert,
  ClipboardList
} from 'lucide-react';

const INITIAL_SKUS: SparePartItem[] = [
  {
    id: 'sku-1',
    skuCode: 'BRK-VLV-PAD-01',
    partName: 'Volvo 9600 Front Disc Brake Pad Set',
    category: 'BRAKES_CHASSIS',
    oemBrand: 'Knorr-Bremse OEM',
    compatibleBusModel: 'Volvo 9600 / B11R Multi-Axle',
    binLocation: 'Rack A-02, Bin 08',
    currentStockQty: 4,
    minReorderLevel: 6,
    unitOfMeasure: 'SETS',
    unitCostInr: 8400,
    eoqUnits: 12,
    abcClass: 'CLASS_A_HIGH_VALUE',
    isLowStock: true,
  },
  {
    id: 'sku-2',
    skuCode: 'SUS-AIR-BEL-04',
    partName: 'Rolling Lobe Air Suspension Bellow',
    category: 'AIR_SUSPENSION',
    oemBrand: 'Firestone Industrial',
    compatibleBusModel: 'Volvo B11R / Scania Metrolink',
    binLocation: 'Rack B-01, Bin 03',
    currentStockQty: 8,
    minReorderLevel: 4,
    unitOfMeasure: 'PCS',
    unitCostInr: 6800,
    eoqUnits: 8,
    abcClass: 'CLASS_B_MEDIUM_VALUE',
    isLowStock: false,
  },
  {
    id: 'sku-3',
    skuCode: 'ENG-FLT-OIL-09',
    partName: 'Full-Flow Lube Oil Spin-on Filter',
    category: 'ENGINE_DRIVETRAIN',
    oemBrand: 'Fleetguard Filters',
    compatibleBusModel: 'Universal Commercial Coaches',
    binLocation: 'Rack C-04, Bin 19',
    currentStockQty: 24,
    minReorderLevel: 10,
    unitOfMeasure: 'PCS',
    unitCostInr: 1250,
    eoqUnits: 30,
    abcClass: 'CLASS_C_ROUTINE_CONSUMABLE',
    isLowStock: false,
  },
  {
    id: 'sku-4',
    skuCode: 'CON-DEF-CAN-20',
    partName: 'Diesel Exhaust Fluid (DEF / AdBlue) 20L Canister',
    category: 'CONSUMABLES_LUBRICANTS',
    oemBrand: 'Indian Oil ClearBlue',
    compatibleBusModel: 'BS-VI SCR Diesel Coaches',
    binLocation: 'Depot Yard Chemical Pallet 02',
    currentStockQty: 14,
    minReorderLevel: 25,
    unitOfMeasure: 'PCS',
    unitCostInr: 950,
    eoqUnits: 50,
    abcClass: 'CLASS_C_ROUTINE_CONSUMABLE',
    isLowStock: true,
  },
  {
    id: 'sku-5',
    skuCode: 'AC-BLW-MTR-02',
    partName: 'Spheros / Denso AC Evaporator Blower Motor',
    category: 'HVAC_COOLING',
    oemBrand: 'Spheros India',
    compatibleBusModel: 'Volvo 9600 Air Conditioned Coaches',
    binLocation: 'Rack A-05, Bin 01',
    currentStockQty: 3,
    minReorderLevel: 2,
    unitOfMeasure: 'PCS',
    unitCostInr: 14500,
    eoqUnits: 4,
    abcClass: 'CLASS_A_HIGH_VALUE',
    isLowStock: false,
  },
  {
    id: 'sku-6',
    skuCode: 'ELC-LED-HLT-07',
    partName: 'Bi-LED Projector Headlamp Assembly (Right)',
    category: 'ELECTRICAL_LIGHTING',
    oemBrand: 'Lumax Industries',
    compatibleBusModel: 'Volvo 9600 Facelift',
    binLocation: 'Rack D-02, Bin 11',
    currentStockQty: 2,
    minReorderLevel: 3,
    unitOfMeasure: 'PCS',
    unitCostInr: 11200,
    eoqUnits: 6,
    abcClass: 'CLASS_A_HIGH_VALUE',
    isLowStock: true,
  },
];

const INITIAL_ISSUE_SLIPS: StoreIssueSlip[] = [
  {
    id: 'slip-1',
    issueSlipNumber: 'SIS-2026-0814',
    workOrderId: 'WO-98421',
    busVehicleNumber: 'TS 09 UA 7788',
    issuedToMechanic: 'R. K. Verma (Senior Brake Tech)',
    skuCode: 'BRK-VLV-PAD-01',
    partName: 'Volvo 9600 Front Disc Brake Pad Set',
    quantityIssued: 2,
    unitCostInr: 8400,
    totalCostInr: 16800,
    timestamp: '2026-09-02 16:30 IST',
    maintenanceReason: 'Preventive front axle brake relining prior to night highway dispatch',
  },
  {
    id: 'slip-2',
    issueSlipNumber: 'SIS-2026-0815',
    workOrderId: 'WO-98425',
    busVehicleNumber: 'TS 08 UB 9900',
    issuedToMechanic: 'S. N. Reddy (Electrical)',
    skuCode: 'CON-DEF-CAN-20',
    partName: 'Diesel Exhaust Fluid (DEF / AdBlue) 20L Canister',
    quantityIssued: 2,
    unitCostInr: 950,
    totalCostInr: 1900,
    timestamp: '2026-09-03 08:45 IST',
    maintenanceReason: 'BS-VI DEF reservoir top-up for Bengaluru scheduled run',
  },
];

const INITIAL_POS: VendorPurchaseOrder[] = [
  {
    id: 'po-1',
    poNumber: 'PO-GM-2026-4412',
    vendorName: 'Volvo Group India Private Limited',
    vendorGstin: '29AABCV0192L1Z4',
    orderDate: '2026-08-29',
    expectedDeliveryDate: '2026-09-05',
    totalAmountInr: 184500,
    status: 'ISSUED_TO_VENDOR',
    itemCount: 4,
  },
  {
    id: 'po-2',
    poNumber: 'PO-GM-2026-4410',
    vendorName: 'Fleetguard Filters Commercial Spares',
    vendorGstin: '36AAACF9912K1Z8',
    orderDate: '2026-08-25',
    expectedDeliveryDate: '2026-08-31',
    totalAmountInr: 45000,
    status: 'GRN_RECEIVED',
    itemCount: 2,
  },
];

export const SparePartsInventoryManager: React.FC = () => {
  const { buses } = useStore();
  const [skus, setSkus] = useState<SparePartItem[]>(INITIAL_SKUS);
  const [issueSlips, setIssueSlips] = useState<StoreIssueSlip[]>(INITIAL_ISSUE_SLIPS);
  const [purchaseOrders, setPurchaseOrders] = useState<VendorPurchaseOrder[]>(INITIAL_POS);
  const [activeTab, setActiveTab] = useState<'catalogue' | 'issue_part' | 'slips_log' | 'purchase_orders'>('catalogue');
  const [searchQuery, setSearchQuery] = useState('');

  // Issue Part State
  const [selectedSkuId, setSelectedSkuId] = useState(skus[0].id);
  const [targetBus, setTargetBus] = useState('TS 09 UA 7788');
  const [mechanicName, setMechanicName] = useState('R. K. Verma');
  const [issueQty, setIssueQty] = useState(1);
  const [reason, setReason] = useState('Scheduled preventive overhaul before interstate departure');
  const [issueSuccess, setIssueSuccess] = useState<StoreIssueSlip | null>(null);

  const handleIssuePart = (e: React.FormEvent) => {
    e.preventDefault();
    const targetSku = skus.find((s) => s.id === selectedSkuId);
    if (!targetSku) return;

    if (targetSku.currentStockQty < Number(issueQty)) {
      alert(`Stock Out Alert: Only ${targetSku.currentStockQty} units of ${targetSku.partName} available in ${targetSku.binLocation}.`);
      return;
    }

    const updatedQty = targetSku.currentStockQty - Number(issueQty);
    const slipNum = `SIS-2026-08${Math.floor(10 + Math.random() * 90)}`;
    const totalCost = Number(issueQty) * targetSku.unitCostInr;

    const newSlip: StoreIssueSlip = {
      id: `slip-${Date.now()}`,
      issueSlipNumber: slipNum,
      workOrderId: `WO-${Math.floor(10000 + Math.random() * 90000)}`,
      busVehicleNumber: targetBus,
      issuedToMechanic: mechanicName,
      skuCode: targetSku.skuCode,
      partName: targetSku.partName,
      quantityIssued: Number(issueQty),
      unitCostInr: targetSku.unitCostInr,
      totalCostInr: totalCost,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST',
      maintenanceReason: reason,
    };

    setSkus(
      skus.map((s) =>
        s.id === targetSku.id
          ? { ...s, currentStockQty: updatedQty, isLowStock: updatedQty <= s.minReorderLevel }
          : s
      )
    );
    setIssueSlips([newSlip, ...issueSlips]);
    setIssueSuccess(newSlip);
  };

  const filteredSkus = skus.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.skuCode.toLowerCase().includes(q) ||
      s.partName.toLowerCase().includes(q) ||
      s.oemBrand.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.binLocation.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-6 text-ivory-100">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-gold-400" />
            <h2 className="text-base font-bold text-ivory-100">
              Commercial Bus Depot Spare Parts Inventory ERP & Workshop Store
            </h2>
          </div>
          <p className="text-xs text-charcoal-400 font-mono">
            Bin location tracking, Economic Order Quantity (EOQ), ABC valuation & mechanic workshop issue slips
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-charcoal-950 p-1 rounded-xl border border-charcoal-800 text-xs">
          <button
            type="button"
            onClick={() => { setActiveTab('catalogue'); setIssueSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'catalogue'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Store Catalogue ({skus.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('issue_part'); setIssueSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'issue_part'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Issue Part to Mechanic</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('slips_log'); setIssueSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition ${
              activeTab === 'slips_log'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            Issue Slips ({issueSlips.length})
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('purchase_orders'); setIssueSuccess(null); }}
            className={`px-3 py-1.5 font-bold rounded-lg transition flex items-center space-x-1 ${
              activeTab === 'purchase_orders'
                ? 'bg-burgundy-800 text-ivory-100 shadow-sm'
                : 'text-charcoal-400 hover:text-ivory-100'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-gold-400" />
            <span>OEM Purchase Orders ({purchaseOrders.length})</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: Store SKU Catalogue */}
      {activeTab === 'catalogue' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-charcoal-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SKU Code, Part Name, OEM Brand, Bin Location, Category..."
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-xl pl-9 pr-4 py-2 text-xs text-ivory-100 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkus.map((item) => (
              <div
                key={item.id}
                className={`p-5 rounded-xl bg-charcoal-950 border space-y-3 ${
                  item.isLowStock
                    ? 'border-red-700/80 ring-1 ring-red-700/40'
                    : 'border-charcoal-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold text-gold-400 font-mono">{item.skuCode}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{item.partName}</h4>
                    <div className="text-[11px] text-charcoal-400 font-sans mt-0.5">
                      {item.oemBrand} &bull; {DepotInventoryService.getCategoryLabel(item.category)}
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                    item.abcClass === 'CLASS_A_HIGH_VALUE'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : item.abcClass === 'CLASS_B_MEDIUM_VALUE'
                      ? 'bg-blue-950 text-blue-300 border border-blue-800'
                      : 'bg-charcoal-900 text-charcoal-300'
                  }`}>
                    {item.abcClass.split('_')[1]}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Available Stock:</span>
                    <strong className={`text-sm font-bold ${
                      item.isLowStock ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {item.currentStockQty} {item.unitOfMeasure}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Min Reorder Level:</span>
                    <strong className="text-ivory-100 text-sm">{item.minReorderLevel} {item.unitOfMeasure}</strong>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-charcoal-800 flex justify-between text-[11px]">
                    <span className="text-charcoal-400">Unit Purchase Cost:</span>
                    <strong className="text-gold-400">₹{item.unitCostInr.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="space-y-1 text-xs font-mono text-charcoal-400 pt-1 border-t border-charcoal-850">
                  <div className="flex justify-between text-[11px]">
                    <span>Warehouse Location:</span>
                    <strong className="text-ivory-200">{item.binLocation}</strong>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span>Recommended EOQ:</span>
                    <strong className="text-emerald-400 font-bold">{item.eoqUnits} {item.unitOfMeasure}</strong>
                  </div>
                </div>

                {item.isLowStock && (
                  <div className="p-2 rounded bg-red-950/40 border border-red-900/60 text-[10px] text-red-300 font-mono flex items-center space-x-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                    <span>Low Stock Alert: Below safety threshold ({item.minReorderLevel} {item.unitOfMeasure}).</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: Issue Part to Workshop Mechanic */}
      {activeTab === 'issue_part' && (
        <form onSubmit={handleIssuePart} className="space-y-4">
          {issueSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 space-y-2 animate-in zoom-in-95">
              <div className="flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>STORE ISSUE SLIP GENERATED: {issueSuccess.issueSlipNumber}</span>
              </div>
              <p>
                Dispatched {issueSuccess.quantityIssued}x <strong>{issueSuccess.partName}</strong> to {issueSuccess.issuedToMechanic} for coach <strong>{issueSuccess.busVehicleNumber}</strong>. Work Order ref: {issueSuccess.workOrderId}.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Select Spare Part Item
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Store Inventory Item</label>
                <select
                  value={selectedSkuId}
                  onChange={(e) => setSelectedSkuId(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  {skus.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.skuCode} &bull; {s.partName} (Stock: {s.currentStockQty} {s.unitOfMeasure} &bull; {s.binLocation})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Issue Quantity</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={issueQty}
                  onChange={(e) => setIssueQty(Number(e.target.value))}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono font-bold"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3">
              <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider font-mono">
                Coach Assignment & Mechanic Authorization
              </h3>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Bus Vehicle Number</label>
                <select
                  value={targetBus}
                  onChange={(e) => setTargetBus(e.target.value)}
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100 font-mono"
                >
                  <option value="TS 09 UA 7788">TS 09 UA 7788 (Volvo 9600 B11R)</option>
                  <option value="TS 08 UB 9900">TS 08 UB 9900 (Volvo B11R Multi-Axle)</option>
                  <option value="TS 07 UB 1122">TS 07 UB 1122 (BharatBenz 1624)</option>
                  <option value="AP 16 TZ 4455">AP 16 TZ 4455 (Ashok Leyland 222-WB)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-charcoal-400 mb-1">Requesting Technician / Mechanic</label>
                <input
                  type="text"
                  value={mechanicName}
                  onChange={(e) => setMechanicName(e.target.value)}
                  required
                  className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-charcoal-400 mb-1">Maintenance Reason / Defect Description</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-2.5 py-1.5 text-xs text-ivory-100"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-burgundy-800 hover:bg-burgundy-700 active:bg-burgundy-900 text-ivory-100 font-bold text-xs shadow-md transition flex items-center space-x-2"
            >
              <Wrench className="w-4 h-4 text-gold-400" />
              <span>Issue Part & Deduct Live Depot Store Inventory</span>
            </button>
          </div>
        </form>
      )}

      {/* VIEW 3: Store Issue Slips Log */}
      {activeTab === 'slips_log' && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-charcoal-800">
            <table className="min-w-full divide-y divide-charcoal-800 text-xs font-mono">
              <thead className="bg-charcoal-950 text-charcoal-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3 text-left">Issue Slip #</th>
                  <th className="p-3 text-left">Bus Number</th>
                  <th className="p-3 text-left">Part Name & SKU</th>
                  <th className="p-3 text-right">Qty</th>
                  <th className="p-3 text-right">Total Cost (₹)</th>
                  <th className="p-3 text-left">Mechanic</th>
                  <th className="p-3 text-left">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-800 bg-charcoal-900/60">
                {issueSlips.map((s) => (
                  <tr key={s.id} className="hover:bg-charcoal-850/50">
                    <td className="p-3 text-gold-400 font-bold">{s.issueSlipNumber}</td>
                    <td className="p-3 text-ivory-100 font-bold">{s.busVehicleNumber}</td>
                    <td className="p-3 text-charcoal-300 font-sans">
                      <div className="font-bold text-ivory-100">{s.partName}</div>
                      <div className="text-[10px] text-charcoal-400 font-mono">{s.skuCode}</div>
                    </td>
                    <td className="p-3 text-right font-bold text-emerald-400">{s.quantityIssued}</td>
                    <td className="p-3 text-right text-ivory-100 font-bold">₹{s.totalCostInr.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-charcoal-300 font-sans">{s.issuedToMechanic}</td>
                    <td className="p-3 text-charcoal-400">{s.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 4: OEM Purchase Orders */}
      {activeTab === 'purchase_orders' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {purchaseOrders.map((po) => (
              <div
                key={po.id}
                className="p-5 rounded-xl bg-charcoal-950 border border-charcoal-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold text-gold-400 font-mono">{po.poNumber}</span>
                    <h4 className="text-sm font-bold text-ivory-100 mt-0.5">{po.vendorName}</h4>
                    <div className="text-[10px] text-charcoal-400 font-mono">GSTIN: {po.vendorGstin}</div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                    po.status === 'GRN_RECEIVED'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {po.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-charcoal-900 border border-charcoal-800 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Total PO Value:</span>
                    <strong className="text-gold-400 text-sm">₹{po.totalAmountInr.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-500 block">Items Count:</span>
                    <strong className="text-ivory-100 text-sm">{po.itemCount} Line Items</strong>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-charcoal-800 flex justify-between text-[11px]">
                    <span className="text-charcoal-400">Expected Delivery:</span>
                    <strong className="text-ivory-200">{po.expectedDeliveryDate}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
