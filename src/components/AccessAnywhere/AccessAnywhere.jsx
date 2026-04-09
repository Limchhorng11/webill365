import { useState, useEffect } from 'react';
import BrowserMockup from '../ui/BrowserMockup';
import MobileMockup from '../ui/MobileMockup';

export default function AccessAnywhere() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-text-heading text-center mb-16 leading-tight">
          Forget where you are,<br />
          bill at any places <span className="text-secondary">any places.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 — Browser */}
          <div className="rounded-2xl bg-white border border-border overflow-hidden flex flex-col">
            <div className="p-8 md:p-10 flex-1">
              <p className="text-secondary text-sm font-medium mb-4">Manage with the Browser</p>
              <h3 className="text-xl md:text-2xl font-bold text-text-heading leading-snug">
                Manage customers, bills, view{' '}
                <span className="text-secondary">real-time</span>{' '}
                payment transactions and check business reports.
              </h3>
            </div>
            <div className="px-5 md:px-7 pb-0">
              <div className="rounded-t-2xl overflow-hidden shadow-lg shadow-gray-300/40 border border-gray-200 border-b-0 h-[220px] md:h-[280px]">
                <BrowserMockup compact={isMobile} />
              </div>
            </div>
          </div>

          {/* Card 2 — Mobile App */}
          <div className="rounded-2xl bg-[#FFF5EE] border border-secondary/10 overflow-hidden flex flex-col">
            <div className="p-8 md:p-10 flex-1">
              <p className="text-secondary text-sm font-medium mb-4">Manage through Mobile App</p>
              <h3 className="text-xl md:text-2xl font-bold text-text-heading leading-snug">
                Issue and send bills to customers and view{' '}
                <span className="text-secondary">real-time</span>{' '}
                transactions on the go.
              </h3>
            </div>
            <div className="flex justify-center px-5 md:px-7 pb-0">
              <div className="w-[200px] md:w-[220px] rounded-t-2xl overflow-hidden shadow-lg shadow-gray-300/40 border border-gray-200 border-b-0 h-[260px] md:h-[320px]">
                <MobileMockup />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
