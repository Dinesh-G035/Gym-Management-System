import { forwardRef } from 'react';

export const Card = forwardRef(({ className = '', children, hoverable = false, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl border border-surface-200 shadow-card ${
        hoverable ? 'hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});
Card.displayName = 'Card';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-primary-100 text-primary-700',
    accent: 'bg-accent-100 text-accent-700',
    success: 'bg-accent-100 text-accent-700',
    warning: 'bg-warning-100 text-warning-700',
    danger: 'bg-danger-100 text-danger-700',
    surface: 'bg-surface-100 text-surface-700',
    active: 'bg-accent-100 text-accent-700',
    inactive: 'bg-danger-100 text-danger-700',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export const StatsCard = ({ title, value, icon: Icon, trend, trendLabel, color = 'primary' }) => {
  const colors = {
    primary: 'bg-primary-50 text-primary-600',
    accent: 'bg-accent-50 text-accent-600',
    warning: 'bg-warning-50 text-warning-600',
    danger: 'bg-danger-50 text-danger-600',
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-surface-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-surface-900">{value}</h3>
          
          {(trend || trendLabel) && (
            <div className="mt-4 flex items-center gap-2">
              {trend && (
                <span className={`text-sm font-medium ${trend > 0 ? 'text-accent-600' : 'text-danger-600'}`}>
                  {trend > 0 ? '+' : ''}{trend}%
                </span>
              )}
              {trendLabel && <span className="text-sm text-surface-500">{trendLabel}</span>}
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${colors[color]}`}>
          {Icon && <Icon />}
        </div>
      </div>
    </Card>
  );
};

