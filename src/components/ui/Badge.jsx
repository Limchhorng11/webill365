const variants = {
  default: 'bg-primary-light text-primary',
  accent: 'bg-secondary-light text-secondary',
  success: 'bg-green-100 text-success',
  popular: 'bg-secondary text-white font-semibold',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
