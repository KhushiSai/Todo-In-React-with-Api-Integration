import { useState, useEffect, useCallback, useMemo } from 'react';
import { Todo, TodoFormData, Priority } from '../types/Todo';
import { TodoApiService } from '../services/todoApi';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [isCreating, setIsCreating] = useState<boolean>(false);

  // Fetch all todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTodos = await TodoApiService.getAllTodos();
      setTodos(fetchedTodos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new todo (completely offline-first)
  const createTodo = useCallback(async (todoData: TodoFormData) => {
    try {
      setIsCreating(true);
      setError(null);
      
      // Create todo immediately with local ID
      const tempId = Date.now();
      const newTodo: Todo = {
        userId: 1,
        id: tempId,
        title: todoData.title,
        completed: todoData.completed,
        priority: todoData.priority,
      };
      
      // Add to state immediately for instant feedback
      setTodos(prev => [...prev, newTodo]);
      
      // Try to sync with server in background (non-blocking)
      setTimeout(async () => {
        try {
          const serverTodo = await TodoApiService.createTodo(todoData);
          // Update with server ID if successful
          setTodos(prev => prev.map(todo => 
            todo.id === tempId ? { ...serverTodo, id: serverTodo.id } : todo
          ));
        } catch (serverError) {
          console.warn('Server sync failed, keeping local todo:', serverError);
          // Keep the local todo - no need to show error to user
        }
      }, 100); // Small delay to ensure UI updates first
      
      return newTodo;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create todo');
      throw err;
    } finally {
      setIsCreating(false);
    }
  }, []);

  // Update a todo (offline-first)
  const updateTodo = useCallback(async (id: number, todoData: Partial<Todo>) => {
    try {
      setError(null);
      
      // Update locally immediately
      const updatedLocalTodo = { ...todoData, id };
      setTodos(prev => prev.map(todo => 
        todo.id === id ? { ...todo, ...todoData } : todo
      ));
      
      // Try to sync with server in background
      setTimeout(async () => {
        try {
          await TodoApiService.updateTodo(id, todoData);
        } catch (serverError) {
          console.warn('Server update failed, keeping local changes:', serverError);
        }
      }, 100);
      
      return updatedLocalTodo;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
      throw err;
    }
  }, []);

  // Toggle todo completion status
  const toggleTodo = useCallback(async (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      await updateTodo(id, { completed: !todo.completed });
    }
  }, [todos, updateTodo]);

  // Delete a todo (offline-first)
  const deleteTodo = useCallback(async (id: number) => {
    try {
      setError(null);
      
      // Remove from state immediately
      setTodos(prev => prev.filter(todo => todo.id !== id));
      
      // Try to sync with server in background
      setTimeout(async () => {
        try {
          await TodoApiService.deleteTodo(id);
        } catch (serverError) {
          console.warn('Server deletion failed, but local deletion succeeded:', serverError);
        }
      }, 100);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo');
      throw err;
    }
  }, []);

  // Filtered todos based on current filter and priority filter
  const filteredTodos = useMemo(() => {
    let filtered = todos;

    // Apply status filter
    switch (filter) {
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      case 'pending':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      default:
        // 'all' - no status filtering
        break;
    }

    // Apply priority filter
    if (priorityFilter !== 'all') {
      filtered = filtered.filter(todo => todo.priority === priorityFilter);
    }

    return filtered;
  }, [todos, filter, priorityFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      pending,
      completionRate
    };
  }, [todos]);

  // Load todos on component mount
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos: filteredTodos,
    allTodos: todos,
    loading,
    isCreating,
    error,
    filter,
    priorityFilter,
    stats,
    setFilter,
    setPriorityFilter,
    fetchTodos,
    createTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
  };
}; 