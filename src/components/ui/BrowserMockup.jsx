import {
  FileText, CreditCard, Users, ChevronDown, ChevronUp,
  BarChart3, Pen, Trash2, Plus, Settings,
} from 'lucide-react';
import webill365Logo from '../../assets/webill365_logo.png';

const bills = [
  { type: 'One-time', no: '20240801001', name: 'Prak Thy', amount: '$120.00', status: 'Paid', statusColor: 'text-green-600 bg-green-50', color: 'bg-blue-400' },
  { type: 'One-time', no: '20240801002', name: 'Khet Kep', amount: '$422.40', status: 'Pending', statusColor: 'text-yellow-600 bg-yellow-50', color: 'bg-orange-400' },
  { type: 'One-time', no: '20240801003', name: 'Phum Bal', amount: '$27.50', status: 'Paid', statusColor: 'text-green-600 bg-green-50', color: 'bg-green-400' },
  { type: 'One-time', no: '20240801004', name: 'Khat Khay', amount: '$81.40', status: 'Overdue', statusColor: 'text-red-500 bg-red-50', color: 'bg-purple-400' },
  { type: 'One-time', no: '20240801005', name: 'Khim Chan', amount: '$340.00', status: 'Paid', statusColor: 'text-green-600 bg-green-50', color: 'bg-pink-400' },
];

const sidebarGroups = [
  { label: 'All', active: true },
  { label: 'Ungroup', active: false, editable: true },
  { label: 'Toul Kork', active: false },
  { label: 'Daun Penh', active: false },
];

const navIcons = [
  { icon: FileText, active: true },
  { icon: CreditCard, active: false },
  { icon: Users, active: false },
  { icon: BarChart3, active: false },
];

export default function BrowserMockup({ compact = false }) {
  if (compact) return <CompactView />;
  return <FullView />;
}

/* ── Full view for tablet/desktop ── */
function FullView() {
  return (
    <div className="flex h-full w-full bg-white overflow-hidden select-none" style={{ fontSize: '9px' }}>
      <aside className="w-[120px] bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="flex items-center gap-1 px-2.5 py-2 border-b border-gray-100">
          <img src={webill365Logo} alt="WeBill365" className="h-3 w-auto" />
          <span className="text-[6px] bg-secondary text-white px-1 py-0.5 rounded font-bold ml-auto">Standard</span>
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1.5 text-gray-600 border-b border-gray-100">
          <CreditCard size={8} className="text-gray-400" />
          <span className="truncate text-[8px]">Kampuchea Co., Ltd.</span>
        </div>
        <div className="px-2 pt-2">
          <div className="flex items-center gap-1 px-1.5 py-1 text-gray-800 font-semibold">
            <FileText size={9} /><span>Bills</span><ChevronUp size={7} className="ml-auto" />
          </div>
          <div className="ml-2 flex flex-col gap-0.5 mt-1">
            {sidebarGroups.map((g) => (
              <div key={g.label} className={`flex items-center gap-1 px-1.5 py-1 rounded ${g.active ? 'bg-primary text-white font-semibold' : 'text-gray-600'}`}>
                <span className="flex-1">{g.label}</span>
                {g.editable && g.active && <div className="flex gap-0.5"><Pen size={6} /><Trash2 size={6} className="text-red-300" /></div>}
              </div>
            ))}
            <div className="flex items-center gap-1 px-1.5 py-1 text-gray-400"><Plus size={7} /><span>Add a group</span></div>
          </div>
        </div>
        <div className="mt-auto px-2 pb-2 flex flex-col gap-0.5">
          <div className="flex items-center gap-1 px-1.5 py-1 text-gray-500"><CreditCard size={9} /><span>Payment Deposits</span></div>
          <div className="flex items-center gap-1 px-1.5 py-1 text-gray-500"><Users size={9} /><span>Customers</span></div>
          <div className="flex items-center gap-1 px-1.5 py-1 text-gray-500"><BarChart3 size={9} /><span>Reports</span></div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="px-3 pt-3 pb-1"><h2 className="font-bold text-gray-900 text-[11px]">Bills</h2></div>
        <div className="flex gap-3 px-3 text-[8px] border-b border-gray-200">
          <span className="text-primary font-semibold border-b-2 border-primary pb-1">All <span className="text-[7px] font-bold">12</span></span>
          <span className="text-gray-400 pb-1">Draft <span>1</span></span>
          <span className="text-gray-400 pb-1">Scheduled <span>2</span></span>
          <span className="text-gray-400 pb-1">In Progress <span>5</span></span>
        </div>
        <div className="flex items-center gap-1 px-3 py-1.5">
          <span className="px-1.5 py-0.5 border border-gray-200 rounded text-gray-600 flex items-center gap-0.5">Bank Account - All <ChevronDown size={6} /></span>
          <span className="px-1.5 py-0.5 border border-gray-200 rounded text-gray-500">01 May 2024 —</span>
        </div>
        <div className="flex-1 overflow-hidden px-2">
          <table className="w-full">
            <thead>
              <tr className="text-gray-400 font-medium border-b border-gray-200 text-[8px]">
                <th className="py-1 px-1 text-left w-5"><input type="checkbox" className="w-2.5 h-2.5 pointer-events-none" readOnly /></th>
                <th className="py-1 px-1 text-left">Bill Type</th>
                <th className="py-1 px-1 text-left">Bill No.</th>
                <th className="py-1 px-1 text-left">Customer Name</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((b, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-1.5 px-1"><input type="checkbox" className="w-2.5 h-2.5 pointer-events-none" readOnly /></td>
                  <td className="py-1.5 px-1 text-gray-600">{b.type}</td>
                  <td className="py-1.5 px-1 text-gray-800 font-medium">{b.no}</td>
                  <td className="py-1.5 px-1 text-gray-700 flex items-center gap-1">
                    <span className={`w-3.5 h-3.5 rounded-full ${b.color} shrink-0 inline-flex items-center justify-center text-white text-[5px] font-bold`}>{b.name[0]}</span>
                    {b.name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

/* ── Compact card view for mobile ── */
function CompactView() {
  return (
    <div className="flex h-full w-full bg-white overflow-hidden select-none" style={{ fontSize: '9px' }}>
      <aside className="w-[40px] bg-[#F8F7FF] border-r border-gray-200 flex flex-col items-center shrink-0 py-2 gap-1">
        {navIcons.map((item, i) => (
          <div key={i} className={`w-7 h-7 flex items-center justify-center rounded-md ${item.active ? 'bg-primary/10 text-primary' : 'text-gray-400'}`}>
            <item.icon size={12} />
          </div>
        ))}
        <div className="mt-auto w-7 h-7 flex items-center justify-center text-gray-400"><Settings size={12} /></div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
          <span className="font-bold text-gray-900 text-[11px]">Bills</span>
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600" />
        </div>
        <div className="flex gap-3 px-3 py-1.5 border-b border-gray-200">
          <span className="text-primary font-semibold text-[8px]">All <span className="bg-blue-100 text-primary px-1 rounded-full font-bold">5</span></span>
          <span className="text-gray-400 text-[8px]">Pending</span>
          <span className="text-gray-400 text-[8px]">Paid</span>
        </div>
        <div className="flex-1 overflow-hidden px-2 py-1.5 flex flex-col gap-1">
          {bills.map((b, i) => (
            <div key={i} className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-gray-100">
              <span className={`w-5 h-5 rounded-full ${b.color} shrink-0 flex items-center justify-center text-white text-[6px] font-bold`}>
                {b.name.split(' ').map(w => w[0]).join('')}
              </span>
              <span className="flex-1 min-w-0 text-gray-800 font-medium truncate">{b.name}</span>
              <span className="text-gray-900 font-bold shrink-0">{b.amount}</span>
              <span className={`text-[7px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${b.statusColor}`}>{b.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
