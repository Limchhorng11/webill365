const variants = {
  primary: 'bg-primary text-white border-primary hover:bg-primary-hover hover:border-primary-hover hover:-translate-y-0.5 hover:shadow-lg',
  secondary: 'bg-transparent text-primary border-primary hover:bg-primary-light hover:-translate-y-0.5',
  outline: 'bg-transparent text-text-heading border-border hover:border-primary hover:text-primary',
  ghost: 'bg-transparent text-text-body border-transparent hover:text-primary px-2',
  white: 'bg-white text-primary border-white hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-lg',
};

const sizes = {
  small: 'px-4 py-2 text-sm',
  default: 'px-6 py-2.5 text-base',
  large: 'px-8 py-3 text-lg',
};

export default function Button({ children, variant = 'primary', size = 'default', onClick, href, className = '' }) {
  const cls = `inline-flex items-center justify-center gap-2 font-semibold border-2 rounded-lg cursor-pointer transition-all duration-250 whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return <a href={href} className={cls}>{children}</a>;
  }

  return <button className={cls} onClick={onClick}>{children}</button>;
}
