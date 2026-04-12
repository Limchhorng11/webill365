import smsSvg from '../../assets/webill365-send-sms.svg';
import emailSvg from '../../assets/webill365-send-email.svg';
import telegramSvg from '../../assets/webill365-send-telegram.svg';

const methods = [
  { icon: smsSvg, label: 'Mobile', description: 'Get bills notification through phone SMS.' },
  { icon: emailSvg, label: 'Email', description: "Send the bills to your customers' email." },
  { icon: telegramSvg, label: 'Telegram', description: 'Get notified about bills via Telegram chatbot.' },
];

export default function IndustriesShowcase() {
  return (
    <section className="py-20 md:py-28 bg-surface-light">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-12 leading-tight">
          Variety of options to send bills to your customers.
        </h2>

        <div className="flex justify-center gap-6 md:gap-10 flex-wrap">
          {methods.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-3 p-4 md:p-6 min-w-[120px] group transition-transform duration-300 hover:-translate-y-1">
              <div className="w-20 h-20 flex items-center justify-center bg-white rounded-2xl shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:scale-105 overflow-hidden">
                <img src={item.icon} alt={item.label} className="w-[72px] h-[72px] object-contain" />
              </div>
              <span className="text-base font-medium text-text-body">{item.label}</span>
              <span className="text-base font-medium text-text-muted text-center">{item.description}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
