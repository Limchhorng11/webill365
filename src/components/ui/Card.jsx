const variants = {
  default: 'border border-border shadow-sm hover:shadow-md hover:-translate-y-1',
  elevated: 'shadow-lg hover:shadow-xl hover:-translate-y-1',
  flat: 'border border-border-light',
  highlight: 'border-2 border-primary shadow-lg hover:shadow-xl hover:-translate-y-1',
};

export default function Card({ children, variant = 'default', className = '' }) {
  return (
    <div className={`bg-white rounded-xl p-6 transition-all duration-250 ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}
