import React, { memo } from 'react';
import { Priority } from '../types/Todo';

interface PriorityBadgeProps {
  priority: Priority;
  size?: 'sm' | 'md' | 'lg';
}

const PriorityBadge: React.FC<PriorityBadgeProps> = memo(({ priority, size = 'md' }) => {
  const getPriorityConfig = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return {
          label: 'High',
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
          borderColor: 'border-red-200',
          dotColor: 'bg-red-500'
        };
      case 'medium':
        return {
          label: 'Medium',
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          borderColor: 'border-yellow-200',
          dotColor: 'bg-yellow-500'
        };
      case 'low':
        return {
          label: 'Low',
          bgColor: 'bg-green-100',
          textColor: 'text-green-800',
          borderColor: 'border-green-200',
          dotColor: 'bg-green-500'
        };
      default:
        return {
          label: 'Medium',
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          borderColor: 'border-yellow-200',
          dotColor: 'bg-yellow-500'
        };
    }
  };

  const config = getPriorityConfig(priority);
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <div className={`
      inline-flex items-center gap-1.5 rounded-full border
      ${config.bgColor} ${config.textColor} ${config.borderColor}
      ${sizeClasses[size]} font-medium
    `}>
      <div className={`w-2 h-2 rounded-full ${config.dotColor}`}></div>
      {config.label}
    </div>
  );
});

PriorityBadge.displayName = 'PriorityBadge';

export default PriorityBadge; 