import React, { memo } from 'react';

interface TodoStatsProps {
  stats: {
    total: number;
    completed: number;
    pending: number;
    completionRate: number;
  };
  onFilterChange: (filter: 'all' | 'completed' | 'pending') => void;
  currentFilter: 'all' | 'completed' | 'pending';
}

const TodoStats: React.FC<TodoStatsProps> = memo(({ stats, onFilterChange, currentFilter }) => {
  const { total, completed, pending, completionRate } = stats;

  const handleCardClick = (filter: 'all' | 'completed' | 'pending') => {
    onFilterChange(filter);
  };

  const getCardConfig = (type: 'total' | 'completed' | 'pending' | 'completion') => {
    switch (type) {
      case 'total':
        return {
          label: 'Total Todos',
          value: total,
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-600',
          borderColor: 'border-blue-200',
          hoverColor: 'hover:bg-blue-100',
          filter: 'all' as const
        };
      case 'completed':
        return {
          label: 'Completed',
          value: completed,
          bgColor: 'bg-green-50',
          textColor: 'text-green-600',
          borderColor: 'border-green-200',
          hoverColor: 'hover:bg-green-100',
          filter: 'completed' as const
        };
      case 'pending':
        return {
          label: 'Pending',
          value: pending,
          bgColor: 'bg-yellow-50',
          textColor: 'text-yellow-600',
          borderColor: 'border-yellow-200',
          hoverColor: 'hover:bg-yellow-100',
          filter: 'pending' as const
        };
      case 'completion':
        return {
          label: 'Completion Rate',
          value: `${completionRate}%`,
          bgColor: 'bg-purple-50',
          textColor: 'text-purple-600',
          borderColor: 'border-purple-200',
          hoverColor: 'hover:bg-purple-100',
          filter: 'all' as const
        };
      default:
        return {
          label: 'Total',
          value: 0,
          bgColor: 'bg-gray-50',
          textColor: 'text-gray-600',
          borderColor: 'border-gray-200',
          hoverColor: 'hover:bg-gray-100',
          filter: 'all' as const
        };
    }
  };

  const cards = [
    { type: 'total' as const, icon: '📋' },
    { type: 'completed' as const, icon: '✅' },
    { type: 'pending' as const, icon: '⏳' },
    { type: 'completion' as const, icon: '📊' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Statistics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {cards.map(({ type, icon }) => {
          const config = getCardConfig(type);
          const isActive = currentFilter === config.filter;
          
          return (
            <button
              key={type}
              onClick={() => handleCardClick(config.filter)}
              className={`
                ${config.bgColor} ${config.borderColor} ${config.hoverColor}
                rounded-lg p-4 text-center border-2 transition-all duration-200
                ${isActive ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
                transform hover:scale-105 active:scale-95
              `}
              disabled={type === 'completion'} // Completion rate card is not clickable
            >
              <div className="text-2xl mb-2">{icon}</div>
              <div className={`text-2xl font-bold ${config.textColor}`}>
                {config.value}
              </div>
              <div className={`text-sm ${config.textColor.replace('600', '700')}`}>
                {config.label}
              </div>
              {isActive && type !== 'completion' && (
                <div className="mt-2 text-xs text-blue-600 font-medium">
                  ✓ Active Filter
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{completionRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
});

TodoStats.displayName = 'TodoStats';

export default TodoStats; 