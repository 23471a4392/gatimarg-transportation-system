import React, { useState } from 'react';
import { CrewKitInventoryService, INITIAL_CREW_KITS } from '../../services/crewKitInventoryService';
import { AlertTriangle, Package } from 'lucide-react';

export const CrewKitInventoryManager: React.FC = () => {
  const [items, setItems] = useState(INITIAL_CREW_KITS);
  const lowStock = CrewKitInventoryService.getLowStockItems(items);
  const totalValue = CrewKitInventoryService.computeTotalStockValue(items);

  const handleIssue = (sku: string) => {
    setItems((prev) =>
      prev.map((i) => (i.sku === sku && i.inStockUnits > 0 ? { ...i, inStockUnits: i.inStockUnits - 1 } : i))
    );
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 shadow-xl space-y-5 text-ivory-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div>
          <div className="flex items-center space-x-2"><Package className="w-5 h-5 text-gold-400" /><h2 className="text-base font-bold">Crew Uniform, Safety Kit &amp; RFID Sleeper Linen Store</h2></div>
          <p className="text-xs text-charcoal-400 font-mono">Stock valuation: ₹{totalValue.toLocaleString()} &bull; Low-stock alerts: {lowStock.length}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        {items.map((item) => {
          const isLow = item.inStockUnits < item.reorderLevel;
          return (
            <div key={item.sku} className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 flex items-center justify-between gap-3">
              <div>
                <div className="text-gold-400 font-bold">{item.sku}</div>
                <div className="text-sm font-bold">{item.itemName}</div>
                <div className="text-[11px] text-charcoal-400">Qty: <strong className={isLow ? 'text-red-400' : 'text-emerald-400'}>{item.inStockUnits}</strong> (Reorder: {item.reorderLevel}) &bull; ₹{item.unitCostInr}</div>
                {isLow && <span className="text-[10px] text-amber-400 inline-flex items-center gap-1 mt-1"><AlertTriangle className="w-3 h-3" /> Reorder Required</span>}
              </div>
              <button type="button" onClick={() => handleIssue(item.sku)} className="px-3 py-1.5 rounded-lg bg-burgundy-800 hover:bg-burgundy-700 font-bold text-xs shrink-0">Issue 1</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
