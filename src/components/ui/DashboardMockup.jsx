import { useState, useEffect } from 'react';
import {
  FileText, CreditCard, Users, Building2, BarChart3, Settings,
  Search, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,
  Bell, Menu, CalendarDays, Plus, X, FileCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import webill365Logo from '../../assets/webill365_logo.png';

const initialBills = [
  { no: 'ddd2',         mobile: '8551 699 9843', due: '08-Apr-2026', amount: '$27.50',  received: '$0.00',  remaining: '$27.50' },
  { no: '2026-0050',    mobile: '8551 699 9843', due: '08-Apr-2026', amount: '$422.40', received: '$0.00',  remaining: '$422.40' },
  { no: 'C516673',      mobile: '8551 283 9849', due: '08-Apr-2026', amount: '$27.50',  received: '$0.00',  remaining: '$27.50' },
  { no: 'Testing 2026', mobile: '8551 283 9849', due: '08-Apr-2026', amount: '$81.40',  received: '$0.00',  remaining: '$81.40' },
  { no: 'C516672',      mobile: '8551 283 9849', due: '08-Apr-2026', amount: '$0.01',   received: '$0.01',  remaining: '$0.00' },
  { no: '01/Apri',      mobile: '8559 340 5909', due: '08-Apr-2026', amount: '$25.00',  received: '$25.00', remaining: '$0.00' },
  { no: 'TT32',         mobile: '',              due: '08-Apr-2026', amount: '$25.00',  received: '$0.00',  remaining: '$25.00' },
  { no: 'TT31',         mobile: '8551 298 7654', due: '08-Apr-2026', amount: '$27.50',  received: '$0.00',  remaining: '$27.50' },
  { no: 'TT30',         mobile: '8559 6724 2179',due: '08-Apr-2026', amount: '$75.00',  received: '$0.00',  remaining: '$75.00' },
];

const sidebarItems = [
  { icon: FileText,    label: 'Bills',              active: true },
  { icon: CreditCard,  label: 'Payment Deposits',   active: false },
  { icon: Users,       label: 'Customers',          active: false, hasChevron: true },
  { icon: Building2,   label: 'Rental Management',  active: false },
  { icon: BarChart3,   label: 'Reports',            active: false },
];

export default function DashboardMockup() {
  const [bills, setBills] = useState(initialBills);
  const [showForm, setShowForm] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [newBill, setNewBill] = useState({ no: '', mobile: '', amount: '' });
  const [highlightIdx, setHighlightIdx] = useState(-1);

  // Auto-dismiss bill preview after 4s
  useEffect(() => {
    if (!selectedBill) return;
    const timer = setTimeout(() => setSelectedBill(null), 4000);
    return () => clearTimeout(timer);
  }, [selectedBill]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newBill.no || !newBill.amount) return;
    const bill = {
      no: newBill.no,
      mobile: newBill.mobile || '',
      due: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-'),
      amount: `$${parseFloat(newBill.amount).toFixed(2)}`,
      received: '$0.00',
      remaining: `$${parseFloat(newBill.amount).toFixed(2)}`,
    };
    setBills([bill, ...bills]);
    setNewBill({ no: '', mobile: '', amount: '' });
    setShowForm(false);
    setHighlightIdx(0);
    setTimeout(() => setHighlightIdx(-1), 2000);
  };

  return (
    <div className="flex h-full w-full bg-white overflow-hidden select-none relative text-[11px]">

      {/* ── Sidebar ── */}
      <aside className="hidden md:flex w-[160px] lg:w-[180px] bg-[#F6F5FF] border-r border-gray-200 flex-col shrink-0">
        <div className="flex items-center gap-2 px-3 py-3 border-b border-gray-200">
          <Menu size={14} className="text-gray-400" />
          <img src={webill365Logo} alt="WeBill365" className="h-[18px] w-auto" />
          <span className="text-[8px] bg-primary-dark text-white px-1.5 py-0.5 rounded font-medium ml-auto whitespace-nowrap">WePoints</span>
        </div>
        <nav className="flex-1 py-3 flex flex-col gap-0.5 px-2">
          {sidebarItems.map((item) => (
            <div key={item.label} className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg ${item.active ? 'bg-primary/10 text-primary font-semibold' : 'text-gray-600'}`}>
              <item.icon size={14} />
              <span className="truncate flex-1">{item.label}</span>
              {item.hasChevron && <ChevronDown size={12} className="text-gray-400" />}
            </div>
          ))}
        </nav>
        <div className="px-2 py-3 border-t border-gray-200">
          <div className="flex items-center gap-2.5 px-2.5 py-2 text-gray-500 rounded-lg"><Settings size={14} /><span>Settings</span></div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 md:px-6 py-2.5">
          <h2 className="font-bold text-gray-900 text-base md:text-lg">Bills</h2>
          <div className="flex items-center gap-3">
            <div className="relative"><Bell size={16} className="text-gray-400" /><span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" /></div>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 border-2 border-white shadow" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-5 px-4 md:px-6 border-b border-gray-200">
          <span className="text-primary font-semibold border-b-2 border-primary pb-2">All <span className="text-[10px] bg-blue-100 text-primary px-1.5 py-0.5 rounded-full ml-1 font-bold">{bills.length}</span></span>
          <span className="text-gray-400 pb-2">Tax <span className="ml-1">7</span></span>
          <span className="text-gray-400 pb-2">Commercial <span className="ml-1">2</span></span>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 px-4 md:px-6 py-2.5 flex-wrap">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 border border-gray-200 rounded-lg text-gray-600">Issue Date <ChevronDown size={11} /></div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 border border-gray-200 rounded-lg text-gray-600">Status - All <ChevronDown size={11} /></div>
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 border border-gray-200 rounded-lg text-gray-500">
            <CalendarDays size={11} /> 01 Apr 2026 — 30 Apr 2026
          </div>
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 border border-gray-200 rounded-lg text-gray-400 ml-auto"><Search size={11} /> Search...</div>

          <button
            onClick={() => setShowForm(true)}
            className="px-3 py-1.5 bg-primary text-white rounded-lg font-semibold flex items-center gap-1.5 hover:bg-primary-hover transition-colors cursor-pointer"
          >
            <Plus size={12} /> New
          </button>
          <button
            onClick={() => bills.length > 0 && setSelectedBill(bills[0])}
            className="px-3 py-1.5 bg-secondary text-white rounded-lg font-semibold flex items-center gap-1.5 hover:bg-secondary-hover transition-colors cursor-pointer"
          >
            <FileCheck size={12} /> Bill
          </button>
        </div>

        {/* ── Table ── */}
        <div className="flex-1 overflow-auto px-2 md:px-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-gray-400 font-medium border-b border-gray-200">
                <th className="w-6 py-2 px-2"><input type="checkbox" className="w-3 h-3 rounded border-gray-300 pointer-events-none" readOnly /></th>
                <th className="text-left py-2 px-2 font-medium whitespace-nowrap">Bill No.&#8645;</th>
                <th className="text-left py-2 px-2 font-medium whitespace-nowrap hidden sm:table-cell">Mobile&#8645;</th>
                <th className="text-left py-2 px-2 font-medium whitespace-nowrap hidden md:table-cell">Due Date&#8645;</th>
                <th className="text-right py-2 px-2 font-medium whitespace-nowrap">Amount&#8645;</th>
                <th className="text-right py-2 px-2 font-medium whitespace-nowrap hidden lg:table-cell">Received&#8645;</th>
                <th className="text-right py-2 px-2 font-medium whitespace-nowrap hidden sm:table-cell">Remaining&#8645;</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill, i) => (
                <motion.tr
                  key={bill.no + i}
                  layout
                  initial={i === highlightIdx ? { backgroundColor: '#EBF5FF' } : {}}
                  animate={{ backgroundColor: i === highlightIdx ? '#EBF5FF' : 'transparent' }}
                  className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors cursor-pointer"
                  onClick={() => setSelectedBill(bill)}
                >
                  <td className="py-2.5 px-2"><input type="checkbox" className="w-3 h-3 rounded border-gray-300 pointer-events-none" readOnly /></td>
                  <td className="py-2.5 px-2 text-gray-800 font-medium">{bill.no}</td>
                  <td className="py-2.5 px-2 text-gray-600 hidden sm:table-cell">{bill.mobile}</td>
                  <td className="py-2.5 px-2 text-gray-600 hidden md:table-cell">{bill.due}</td>
                  <td className="py-2.5 px-2 text-gray-800 text-right">{bill.amount}</td>
                  <td className="py-2.5 px-2 text-gray-600 text-right hidden lg:table-cell">{bill.received}</td>
                  <td className={`py-2.5 px-2 text-right font-medium hidden sm:table-cell ${bill.remaining === '$0.00' ? 'text-green-600' : 'text-gray-800'}`}>{bill.remaining}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-3 px-4 md:px-6 py-2 border-t border-gray-200 text-gray-500 shrink-0">
          <span>Page rows</span>
          <span className="px-2 py-0.5 border border-gray-200 rounded flex items-center gap-1">10 <ChevronDown size={10} /></span>
          <span>{bills.length} of {bills.length}</span>
          <div className="flex items-center gap-1 ml-auto">
            <ChevronsLeft size={12} className="text-gray-300" /><ChevronLeft size={12} className="text-gray-300" />
            <ChevronRight size={12} className="text-gray-300" /><ChevronsRight size={12} className="text-gray-300" />
          </div>
        </div>
      </main>

      {/* ═══════ NEW BILL FORM OVERLAY ═══════ */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 bg-black/20 flex items-start justify-center pt-4 px-2 rounded-[inherit] overflow-hidden"
            onClick={() => setShowForm(false)}
          >
            <motion.form
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleCreate}
              className="bg-white rounded-xl md:rounded-2xl shadow-2xl w-[90%] max-w-[240px] md:max-w-[380px] overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 md:px-6 py-2 md:py-3.5 border-b border-gray-100 bg-primary">
                <img src={webill365Logo} alt="WeBill365" className="h-[10px] md:h-[16px] brightness-0 invert" />
                <button type="button" onClick={() => setShowForm(false)} className="text-white/70 hover:text-white cursor-pointer"><X size={14} /></button>
              </div>

              <div className="p-3 md:p-5 flex flex-col gap-2 md:gap-3.5">
                <div>
                  <label className="text-[9px] md:text-xs font-medium text-gray-500 uppercase tracking-wide">Bill No. *</label>
                  <input
                    value={newBill.no}
                    onChange={(e) => setNewBill({ ...newBill, no: e.target.value })}
                    placeholder="e.g. INV-2026-001"
                    className="w-full mt-0.5 md:mt-1 px-2 md:px-3 py-1.5 md:py-2.5 border border-gray-200 rounded-md md:rounded-lg text-[10px] md:text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-[9px] md:text-xs font-medium text-gray-500 uppercase tracking-wide">Mobile</label>
                  <input
                    value={newBill.mobile}
                    onChange={(e) => setNewBill({ ...newBill, mobile: e.target.value })}
                    placeholder="e.g. 855 12 345 678"
                    className="w-full mt-0.5 md:mt-1 px-2 md:px-3 py-1.5 md:py-2.5 border border-gray-200 rounded-md md:rounded-lg text-[10px] md:text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-[9px] md:text-xs font-medium text-gray-500 uppercase tracking-wide">Amount *</label>
                  <input
                    value={newBill.amount}
                    onChange={(e) => setNewBill({ ...newBill, amount: e.target.value })}
                    placeholder="e.g. 150.00"
                    type="number"
                    step="0.01"
                    className="w-full mt-0.5 md:mt-1 px-2 md:px-3 py-1.5 md:py-2.5 border border-gray-200 rounded-md md:rounded-lg text-[10px] md:text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex gap-2 md:gap-3 px-3 md:px-5 pb-3 md:pb-5">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-2 md:px-4 py-1.5 md:py-2.5 border border-gray-200 rounded-md md:rounded-lg text-[10px] md:text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-2 md:px-4 py-1.5 md:py-2.5 bg-primary text-white rounded-md md:rounded-lg text-[10px] md:text-sm font-semibold hover:bg-primary-hover transition-colors cursor-pointer">
                  Create
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ BILL PREVIEW POPUP ═══════ */}
      <AnimatePresence>
        {selectedBill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-30 bg-black/20 flex items-start justify-center pt-4 px-2 rounded-[inherit] overflow-hidden"
            onClick={() => setSelectedBill(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl md:rounded-2xl shadow-2xl w-[90%] max-w-[250px] md:max-w-[380px] overflow-hidden"
            >
              {/* Invoice header */}
              <div className="bg-primary px-3 md:px-5 py-1.5 md:py-3 flex items-center justify-between">
                <img src={webill365Logo} alt="WeBill365" className="h-[10px] md:h-[16px] brightness-0 invert" />
                <button onClick={() => setSelectedBill(null)} className="text-white/70 hover:text-white cursor-pointer"><X size={11} className="md:!w-4 md:!h-4" /></button>
              </div>

              {/* Invoice body */}
              <div className="p-3 md:p-5">
                <div className="flex items-center justify-between mb-3 md:mb-5">
                  <div>
                    <p className="text-[8px] md:text-xs text-gray-400 uppercase tracking-wide">Bill No.</p>
                    <p className="text-xs md:text-lg font-bold text-gray-900">{selectedBill.no}</p>
                  </div>
                  <div className={`px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[8px] md:text-xs font-semibold ${selectedBill.remaining === '$0.00' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {selectedBill.remaining === '$0.00' ? 'Paid' : 'Pending'}
                  </div>
                </div>

                <div className="space-y-2 md:space-y-3 text-[10px] md:text-sm">
                  {selectedBill.mobile && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Mobile</span>
                      <span className="text-gray-800 font-medium">{selectedBill.mobile}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-400">Due Date</span>
                    <span className="text-gray-800 font-medium">{selectedBill.due}</span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 my-2" />
                  <div className="flex justify-between">
                    <span className="text-gray-400">Bill Amount</span>
                    <span className="text-gray-900 font-bold">{selectedBill.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Received</span>
                    <span className="text-green-600 font-medium">{selectedBill.received}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Remaining</span>
                    <span className={`font-bold ${selectedBill.remaining === '$0.00' ? 'text-green-600' : 'text-secondary'}`}>{selectedBill.remaining}</span>
                  </div>
                </div>
              </div>

              {/* Auto-dismiss progress bar */}
              <div className="h-1 bg-gray-100">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 4, ease: 'linear' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
