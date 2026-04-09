import Card from '../ui/Card';
import { content } from '../../data/content';
import smsSvg from '../../assets/webill365-send-sms.svg';
import emailSvg from '../../assets/webill365-send-email.svg';
import telegramSvg from '../../assets/webill365-send-telegram.svg';

const iconAssets = {
  MessageSquare: smsSvg,
  Mail: emailSvg,
  Send: telegramSvg,
};

export default function BillDelivery() {
  const { headline, methods } = content.billDelivery;

  return (
    <section className="py-20 md:py-28 bg-surface-light">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-12 leading-tight">
          {headline}
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {methods.map((method, index) => (
            <Card key={index} variant="default" className="text-center px-6 py-8 hover:shadow-xl">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <img src={iconAssets[method.icon]} alt={method.title} className="w-20 h-20 object-contain" />
              </div>
              <h3 className="text-xl font-semibold text-text-heading mb-2">{method.title}</h3>
              <p className="text-text-body leading-relaxed">{method.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
