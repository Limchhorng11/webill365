import React from 'react';
import { cn } from '../../lib/utils';

function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'bg-white relative w-full rounded-xl',
        'p-1.5 shadow-xl backdrop-blur-xl',
        'border border-border',
        className,
      )}
      {...props}
    />
  );
}

function Header({ className, children, glassEffect = true, ...props }) {
  return (
    <div
      className={cn(
        'bg-surface-light/80 relative mb-4 rounded-xl border border-border p-5',
        className,
      )}
      {...props}
    >
      {glassEffect && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-48 rounded-[inherit]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 40%, rgba(0,0,0,0) 100%)',
          }}
        />
      )}
      {children}
    </div>
  );
}

function Plan({ className, ...props }) {
  return <div className={cn('mb-6 flex items-center justify-between', className)} {...props} />;
}

function Description({ className, ...props }) {
  return <p className={cn('text-text-muted text-xs', className)} {...props} />;
}

function PlanName({ className, ...props }) {
  return <div className={cn('text-text-body flex items-center gap-2 text-sm font-medium [&_svg]:size-4', className)} {...props} />;
}

function Badge({ className, ...props }) {
  return <span className={cn('border border-primary/20 text-primary rounded-full px-2 py-0.5 text-xs font-medium', className)} {...props} />;
}

function Price({ className, ...props }) {
  return <div className={cn('mb-4 flex items-end gap-1', className)} {...props} />;
}

function MainPrice({ className, ...props }) {
  return <span className={cn('text-3xl font-extrabold tracking-tight text-text-heading', className)} {...props} />;
}

function Period({ className, ...props }) {
  return <span className={cn('text-text-body pb-1 text-sm', className)} {...props} />;
}

function OriginalPrice({ className, ...props }) {
  return <span className={cn('text-text-muted mr-1 ml-auto text-lg line-through', className)} {...props} />;
}

function Body({ className, ...props }) {
  return <div className={cn('space-y-5 p-3', className)} {...props} />;
}

function List({ className, ...props }) {
  return <ul className={cn('space-y-3', className)} {...props} />;
}

function ListItem({ className, ...props }) {
  return <li className={cn('text-text-body flex items-start gap-3 text-base', className)} {...props} />;
}

function Separator({ children = 'Upgrade to access', className, ...props }) {
  return (
    <div className={cn('text-text-muted flex items-center gap-3 text-sm mb-3.5', className)} {...props}>
      <span className="bg-border h-[1px] flex-1" />
      <span className="text-text-muted shrink-0">{children}</span>
      <span className="bg-border h-[1px] flex-1" />
    </div>
  );
}

export { Card, Header, Description, Plan, PlanName, Badge, Price, MainPrice, Period, OriginalPrice, Body, List, ListItem, Separator };
