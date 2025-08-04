import React, { memo } from 'react';
import { Priority } from '../types/Todo';

interface TodoFilterProps {
  currentFilter: 'all' | 'completed' | 'pending';
  currentPriorityFilter: Priority | 'all';
  onFilterChange: (filter: 'all' | 'completed' | 'pending') => void;
  onPriorityFilterChange: (priority: Priority | 'all') => void;
  stats: {
    total: number;
    completed: number;
    pending: number;
  };
}

const TodoFilter: React.FC<TodoFilterProps> = memo(({ 
  currentFilter, 
  currentPriorityFilter,
  onFilterChange, 
  onPriorityFilterChange,
  stats 
}) => {
  const filterOptions = [
    { value: 'all' as const, label: 'All', count: stats.total },
    { value: 'completed' as const, label: 'Completed', count: stats.completed },
    { value: 'pending' as const, label: 'Pending', count: stats.pending },
  ];

  const priorityOptions = [
    { value: 'all' as const, label: 'All Priorities', color: 'text-gray-600' },
    { value: 'high' as const, label: 'High Priority', color: 'text-red-600' },
    { value: 'medium' as const, label: 'Medium Priority', color: 'text-yellow-600' },
    { value: 'low' as const, label: 'Low Priority', color: 'text-green-600' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter Todos</h2>
      
      {/* Status Filter */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onFilterChange(option.value)}
              className={`px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                currentFilter === option.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {option.label}
              <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                currentFilter === option.value
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {option.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Priority Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Priority</h3>
        <div className="flex flex-wrap gap-2">
          {priorityOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onPriorityFilterChange(option.value)}
              className={`px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                currentPriorityFilter === option.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className={currentPriorityFilter === option.value ? 'text-white' : option.color}>
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});

TodoFilter.displayName = 'TodoFilter';

export default TodoFilter; 