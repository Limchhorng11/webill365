const bills = [
  { name: 'Kang Chab', due: 'Due 30 Aug 2024', amount: '$153.00', status: 'Paid', statusColor: 'text-green-600', color: 'bg-blue-400' },
  { name: 'Sok Sophanna', due: 'Due 30 Aug 2024', amount: '$200.00', status: 'Overdue', statusColor: 'text-red-500', color: 'bg-orange-400' },
  { name: 'Khat Khay', due: 'Due 30 Aug 2024', amount: '$500.00', status: 'In Progress', statusColor: 'text-blue-500', color: 'bg-purple-400' },
  { name: 'Khim Chan', due: 'Due 30 Aug 2024', amount: '$700.00', status: 'Partially Paid', statusColor: 'text-pink-500', color: 'bg-pink-400' },
];

const tabs = [
  { label: 'All', count: 128, active: true, bg: 'bg-secondary text-white' },
  { label: 'Overdue', count: 64, active: false, bg: 'bg-gray-100 text-gray-600' },
  { label: 'Progress', count: 32, active: false, bg: 'bg-gray-100 text-gray-600' },
  { label: 'Paid', count: 32, active: false, bg: 'bg-gray-100 text-gray-600' },
];

export default function MobileMockup() {
  return (
    <div className="flex flex-col h-full w-full bg-[#FBF8F5] overflow-hidden select-none" style={{ fontSize: '8px' }}>

      {/* Top bar */}
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-1 text-gray-600">
          <div className="w-4 h-4 rounded-full bg-gray-300" />
          <span className="text-[8px] font-medium">All Groups</span>
          <svg width="6" height="6" viewBox="0 0 10 10" className="text-gray-400"><path d="M2 3.5L5 7L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-100 flex items-center justify-center">
            <span className="text-[5px] text-red-500 font-bold">!</span>
          </div>
          <svg width="10" height="10" viewBox="0 0 16 16" className="text-gray-400"><path d="M2 4h12M2 8h12M2 12h12" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
        </div>
      </div>

      {/* Summary card */}
      <div className="mx-3 mb-2 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
        <p className="text-gray-400 text-[7px] mb-0.5">All / 128 Bills</p>
        <p className="text-gray-900 font-bold text-[14px] leading-none">$12,550.00</p>
        <p className="text-gray-400 text-[6px] mt-0.5">01 JUL → 30 AUG 2024</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 px-3 mb-2">
        {tabs.map((t) => (
          <span key={t.label} className={`px-1.5 py-0.5 rounded-full text-[6px] font-semibold ${t.bg}`}>
            {t.label} {t.count}
          </span>
        ))}
      </div>

      {/* Section label */}
      <div className="px-3 mb-1">
        <p className="text-gray-400 text-[6px] uppercase tracking-wider font-medium">AUGUST 2024 / 28 BILLS</p>
      </div>

      {/* Bill list */}
      <div className="flex-1 overflow-hidden px-3 flex flex-col gap-1">
        {bills.map((b, i) => (
          <div key={i} className="flex items-center gap-2 bg-white rounded-lg p-2 border border-gray-100">
            <span className={`w-5 h-5 rounded-full ${b.color} shrink-0 flex items-center justify-center text-white text-[5px] font-bold`}>
              {b.name.split(' ').map(w => w[0]).join('')}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-800 text-[8px]">{b.name}</span>
                <span className="font-bold text-gray-900 text-[8px]">{b.amount}</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-gray-400 text-[6px]">{b.due}</span>
                <span className={`text-[6px] font-semibold ${b.statusColor}`}>{b.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
