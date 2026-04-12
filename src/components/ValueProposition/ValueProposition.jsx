import { Building, Users, CreditCard, QrCode, ArrowRight, ScanLine } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { content } from '../../data/content';

export default function ValueProposition() {
  const { headline, highlightWords, forBusiness, forCustomer } = content.valueProposition;

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-12 leading-tight">
          {headline}{' '}
          {highlightWords.map((word, i) => (
            <span key={i}>
              <span className="text-primary">{word}</span>
              {i < highlightWords.length - 1 && ' & '}
            </span>
          ))}
        </h2>

        <Tabs defaultValue="business" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-0" shape="pill" size="lg">
            <TabsTrigger value="business">
              <Building /> {forBusiness.title}
            </TabsTrigger>
            <TabsTrigger value="customer">
              <Users /> {forCustomer.title}
            </TabsTrigger>
          </TabsList>

          {/* For Business — Primary Background */}
          <TabsContent value="business" className="mt-4">
            <div className="bg-primary rounded-2xl p-8 md:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="flex flex-col gap-5">
                  <h3 className="text-2xl md:text-3xl font-bold">{forBusiness.title}</h3>
                  <p className="text-white/85 text-base md:text-lg leading-relaxed">
                    {forBusiness.description}
                  </p>
                  <div className="flex gap-3 pt-2">
                    <a href="/demo" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors">
                      Get Started <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: CreditCard, label: 'Virtual Accounts', desc: 'Assign to each customer' },
                    { icon: Building, label: 'Multi-bank', desc: 'Track from any bank' },
                    { icon: ScanLine, label: 'Bulk Billing', desc: 'Send bills in bulk' },
                    { icon: QrCode, label: 'KHQR Support', desc: 'Scan & pay instantly' },
                  ].map((feature, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex flex-col gap-2 hover:bg-white/15 transition-colors">
                      <feature.icon size={22} className="text-white/90" />
                      <span className="font-semibold text-sm">{feature.label}</span>
                      <span className="text-white/70 text-xs">{feature.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* For Customer — Secondary Background */}
          <TabsContent value="customer" className="mt-4">
            <div className="bg-secondary rounded-2xl p-8 md:p-12 text-white">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="flex flex-col gap-5">
                  <h3 className="text-2xl md:text-3xl font-bold">{forCustomer.title}</h3>
                  <p className="text-white/85 text-base md:text-lg leading-relaxed">
                    {forCustomer.description}
                  </p>
                  <div className="flex gap-3 pt-2">
                    <a href="/signup" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-secondary font-semibold rounded-lg hover:bg-white/90 transition-colors">
                      Get Started <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: QrCode, label: 'KHQR Scan', desc: 'Simple scan to pay' },
                    { icon: CreditCard, label: 'Virtual Account', desc: 'No complex IDs needed' },
                    { icon: ScanLine, label: 'Instant Pay', desc: 'Fast & secure payments' },
                    { icon: Users, label: 'Easy Access', desc: 'Pay from any device' },
                  ].map((feature, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex flex-col gap-2 hover:bg-white/15 transition-colors">
                      <feature.icon size={22} className="text-white/90" />
                      <span className="font-semibold text-sm">{feature.label}</span>
                      <span className="text-white/70 text-xs">{feature.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
