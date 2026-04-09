import { content } from '../../data/content';
import mfisSvg from '../../assets/webill365-mfis-ico.svg';
import educationSvg from '../../assets/webill365-education-ico.svg';
import realestateSvg from '../../assets/webill365-realestate-ico.svg';
import telecomSvg from '../../assets/webill365-telecom-ico.svg';
import accountingSvg from '../../assets/webill365-accounting-ico.svg';

const iconAssets = {
  Landmark: mfisSvg,
  GraduationCap: educationSvg,
  Building2: realestateSvg,
  Radio: telecomSvg,
  Calculator: accountingSvg,
};

export default function Industries() {
  const { headline, highlightWord, list } = content.industries;

  return (
    <section className="py-20 md:py-28 bg-surface-light">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-12 leading-tight">
          {headline} <span className="text-primary">{highlightWord}</span>
        </h2>

        <div className="flex justify-center gap-6 md:gap-10 flex-wrap">
          {list.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-3 p-4 md:p-6 min-w-[120px] group transition-transform duration-300 hover:-translate-y-1">
              <div className="w-20 h-20 flex items-center justify-center bg-white rounded-2xl shadow-md transition-all duration-300 group-hover:shadow-lg group-hover:scale-105 overflow-hidden">
                <img src={iconAssets[item.icon]} alt={item.label} className="w-[72px] h-[72px] object-contain" />
              </div>
              <span className="text-base font-medium text-text-body">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
