import { ArrowRight, PlusIcon } from 'lucide-react';
import Button from '../ui/Button';
import { content } from '../../data/content';
import platformImg from '../../assets/Mask-group-image.png';

export default function CTABanner() {
  const { headline, highlightWord, description, cta } = content.ctaBanner;

  return (
    <section className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative flex flex-col md:flex-row items-center gap-8 border-y border-border bg-[radial-gradient(35%_80%_at_25%_0%,var(--color-primary)_/.06,transparent)] px-4 sm:px-6 md:px-12 py-10 md:py-14 overflow-hidden">

          {/* Corner plus icons — hidden on small screens */}
          <PlusIcon className="absolute top-[-12px] left-[-12px] z-10 size-6 text-text-muted hidden sm:block" strokeWidth={1} />
          <PlusIcon className="absolute top-[-12px] right-[-12px] z-10 size-6 text-text-muted hidden sm:block" strokeWidth={1} />
          <PlusIcon className="absolute bottom-[-12px] left-[-12px] z-10 size-6 text-text-muted hidden sm:block" strokeWidth={1} />
          <PlusIcon className="absolute bottom-[-12px] right-[-12px] z-10 size-6 text-text-muted hidden sm:block" strokeWidth={1} />

          {/* Side borders — hidden on small screens */}
          <div className="absolute -inset-y-6 left-0 w-px border-l border-border pointer-events-none hidden sm:block" />
          <div className="absolute -inset-y-6 right-0 w-px border-r border-border pointer-events-none hidden sm:block" />

          {/* Center dashed line */}
          <div className="absolute top-0 left-1/2 h-full border-l border-dashed border-border/50 -z-10 hidden md:block" />

          {/* Text content */}
          <div className="flex-1 min-w-0 space-y-5 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-heading leading-tight">
              {headline} <span className="text-secondary">{highlightWord}</span>
            </h2>
            <p className="text-text-body leading-relaxed max-w-md mx-auto md:mx-0">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
              <Button variant="outline" size="large" href="/contact" className="w-full sm:w-auto">
                Contact Sales
              </Button>
              <Button variant="primary" size="large" href="/signup" className="w-full sm:w-auto">
                {cta} <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 min-w-0 flex justify-center md:justify-end">
            <img
              src={platformImg}
              alt="WeBill365 Platform"
              className="w-full max-w-sm md:max-w-md rounded-xl shadow-2xl shadow-primary/10 border border-border"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
