import { cn } from '../../lib/utils';
import * as PricingCard from '../ui/pricing-card';
import { CheckCircle2, Users, Building, Briefcase, Link2, Info } from 'lucide-react';

const plans = [
  {
    icon: <Users className="text-secondary" />,
    name: 'Basic',
    description: 'For the Business with Small Billing Amount (e-Commerce, Utilities, and Telecom)',
    price: "Let's talk",
    variant: 'outline',
    buttonText: 'Try for free',
    sections: [
      {
        label: 'Free',
        items: [
          'Installation, Training, and Customer Support',
          'Invoice Customization',
        ],
      },
      {
        label: 'Bill delivery method',
        items: [
          '$0.06 charge per SMS',
          'Free bills delivery via email, telegram and app push',
        ],
      },
    ],
  },
  {
    icon: <Briefcase className="text-primary" />,
    name: 'Standard',
    badge: 'Popular',
    description: 'Best for Small Business with 100 bills/month, Educations (Kindergarten, Language, Tutoring), Housing Services',
    price: "Let's talk",
    variant: 'default',
    buttonText: 'Try for free',
    sections: [
      {
        label: 'Free',
        items: [
          'Installation, Training, and Customer Support',
          'Invoice Customization',
        ],
      },
      {
        label: 'Bill delivery method',
        items: [
          '$0.06 charge per SMS',
          'Free bills delivery via email, telegram and app push',
        ],
      },
    ],
  },
  {
    icon: <Building className="text-secondary" />,
    name: 'Enterprise',
    description: 'For large companies with 1,000+ bills per month',
    price: "Let's talk",
    variant: 'outline',
    buttonText: 'Contact us',
    sections: [
      {
        label: 'Free',
        items: [
          'Installation, Training, and Customer Support',
          'Invoice Customization',
        ],
      },
      {
        label: 'Dedicated billing accounts',
        items: [
          { text: 'APIs List', isLink: true },
        ],
      },
    ],
  },
];

export default function Pricing() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="pricing">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl space-y-3 mb-12">
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-text-heading tracking-tight">
            Choose the <span className="text-primary">right plan</span>
            <br />that fits your business
          </h2>
          <p className="text-text-body text-center text-base">
            Start free, scale as you grow. All plans include core billing features.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <PricingCard.Card className="md:min-w-[240px]" key={plan.name}>
              <PricingCard.Header>
                <PricingCard.Plan>
                  <PricingCard.PlanName>
                    {plan.icon}
                    <span>{plan.name}</span>
                  </PricingCard.PlanName>
                  {plan.badge && <PricingCard.Badge>{plan.badge}</PricingCard.Badge>}
                </PricingCard.Plan>

                <PricingCard.Price>
                  <PricingCard.MainPrice>{plan.price}</PricingCard.MainPrice>
                </PricingCard.Price>

                <a
                  href="#"
                  className={cn(
                    'flex w-full items-center justify-center rounded-lg py-2.5 text-sm font-semibold transition-colors',
                    plan.variant === 'default'
                      ? 'bg-primary text-white hover:bg-primary-hover'
                      : plan.name === 'Enterprise'
                        ? 'bg-secondary text-white hover:bg-secondary-hover'
                        : 'border border-border bg-white text-text-heading hover:bg-surface-light',
                  )}
                >
                  {plan.buttonText} ›
                </a>
              </PricingCard.Header>

              <PricingCard.Body>
                {plan.sections.map((section, sIdx) => (
                  <div key={sIdx}>
                    {sIdx > 0 && <PricingCard.Separator children={section.label} />}
                    {sIdx === 0 && (
                      <PricingCard.Description className="mb-3 font-semibold uppercase tracking-wider text-text-heading">
                        {section.label}
                      </PricingCard.Description>
                    )}
                    <PricingCard.List>
                      {section.items.map((item, iIdx) => {
                        const text = typeof item === 'string' ? item : item.text;
                        const isLink = typeof item === 'object' && item.isLink;
                        return (
                          <PricingCard.ListItem key={iIdx}>
                            <CheckCircle2
                              className={cn('h-4 w-4 flex-shrink-0 mt-0.5', plan.variant === 'default' ? 'text-primary' : 'text-secondary')}
                            />
                            <span>
                              {isLink ? (
                                <a href="#" className="text-primary hover:underline inline-flex items-center gap-1">
                                  {text} <Link2 size={11} />
                                </a>
                              ) : (
                                text
                              )}
                            </span>
                          </PricingCard.ListItem>
                        );
                      })}
                    </PricingCard.List>
                  </div>
                ))}

                <PricingCard.Description className="mt-2">
                  {plan.description}
                </PricingCard.Description>
              </PricingCard.Body>
            </PricingCard.Card>
          ))}
        </div>
      </div>
    </section>
  );
}
