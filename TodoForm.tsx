import React, { useState, useCallback } from 'react';
import { TodoFormData, Priority } from '../types/Todo';

interface TodoFormProps {
  onSubmit: (todoData: TodoFormData) => Promise<void>;
  loading?: boolean;
}

const TodoForm: React.FC<TodoFormProps> = ({ onSubmit, loading = false }) => {
  const [title, setTitle] = useState('');
  const [completed, setCompleted] = useState(false);
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      // Create todoData outside try block so it's accessible in catch
      const todoData = { title: title.trim(), completed, priority };
      
      try {
        // Clear form immediately for instant feedback
        setTitle('');
        setCompleted(false);
        setPriority('medium');
        
        // Submit the todo
        await onSubmit(todoData);
      } catch (error) {
        // If there's an error, restore the form data
        setTitle(todoData.title);
        setCompleted(todoData.completed);
        setPriority(todoData.priority);
        console.error('Failed to create todo:', error);
      }
    }
  }, [title, completed, priority, onSubmit]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  }, [handleSubmit]);

  const priorityOptions: { value: Priority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'text-green-600' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
    { value: 'high', label: 'High', color: 'text-red-600' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Todo</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="todo-title" className="block text-sm font-medium text-gray-700 mb-2">
            Todo Title
          </label>
          <textarea
            id="todo-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Enter your todo title..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={3}
            disabled={loading}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority
          </label>
          <div className="flex gap-4">
            {priorityOptions.map((option) => (
              <label key={option.value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  value={option.value}
                  checked={priority === option.value}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="sr-only"
                  disabled={loading}
                />
                <div className={`
                  w-4 h-4 rounded-full border-2 mr-2 flex items-center justify-center
                  ${priority === option.value 
                    ? `border-${option.color.split('-')[1]}-500 bg-${option.color.split('-')[1]}-500` 
                    : 'border-gray-300'
                  }
                `}>
                  {priority === option.value && (
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  )}
                </div>
                <span className={`text-sm font-medium ${option.color}`}>
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center">
          <input
            id="todo-completed"
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            disabled={loading}
          />
          <label htmlFor="todo-completed" className="ml-2 block text-sm text-gray-700">
            Mark as completed
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !title.trim()}
            className={`px-6 py-2 rounded-md text-white font-medium transition-all duration-200 ${
              loading || !title.trim()
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 active:scale-95'
            }`}
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Adding...</span>
              </div>
            ) : (
              'Add Todo'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm; 