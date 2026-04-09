import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const cardVariants = {
  initial: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -5,
    transition: { type: 'spring', stiffness: 300, damping: 15 },
  },
};

const LinkCard = React.forwardRef(
  ({ className, title, description, imageUrl, href, icon: Icon, iconColor = 'text-primary', bgColor = 'bg-white', ...props }, ref) => {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={cn(
          'group relative flex h-80 w-full flex-col justify-between overflow-hidden',
          'rounded-2xl border border-border p-6 shadow-sm',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          'cursor-pointer',
          bgColor,
          className
        )}
        variants={cardVariants}
        initial="initial"
        whileHover="hover"
        aria-label={`Link to ${title}`}
        {...props}
      >
        {/* Text content */}
        <div className="z-10">
          {Icon && (
            <div className={cn('mb-3 inline-flex items-center justify-center w-10 h-10 rounded-lg', iconColor === 'text-primary' ? 'bg-primary-light' : 'bg-secondary-light')}>
              <Icon size={20} className={iconColor} />
            </div>
          )}
          <h3 className="mb-2 text-2xl font-bold tracking-tight text-text-heading">
            {title}
          </h3>
          <p className="max-w-[85%] text-sm leading-relaxed text-text-body">
            {description}
          </p>
        </div>

        {/* Image — bottom-right with hover scale */}
        <div className="absolute bottom-0 right-0 h-44 w-44 translate-x-4 translate-y-4">
          <motion.img
            src={imageUrl}
            alt={`${title} illustration`}
            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-110"
            draggable={false}
          />
        </div>

        {/* Hover glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      </motion.a>
    );
  }
);

LinkCard.displayName = 'LinkCard';

export { LinkCard };
