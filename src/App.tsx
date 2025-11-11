import React, { useState, useMemo, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { CategorySection } from './components/CategorySection';
import { StatCard } from './components/StatCard';
import { Task, TaskFormData, Category, FilterStatus } from './types';
import './App.css';

const App: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasktrack-tasks', []);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('tasktrack-theme', 'light');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    category: 'work',
    priority: 'medium'
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-color-scheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;
    
    const newTask: Task = {
      id: Date.now(),
      ...formData,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks(prev => [...prev, newTask]);
    setFormData({
      title: '',
      description: '',
      category: 'work',
      priority: 'medium'
    });
  };

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const categoryMatch = filterCategory === 'all' || task.category === filterCategory;
      const statusMatch = filterStatus === 'all' || 
                         (filterStatus === 'active' && !task.completed) ||
                         (filterStatus === 'completed' && task.completed);
      return categoryMatch && statusMatch;
    });
  }, [tasks, filterCategory, filterStatus]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { total, completed, active, completionRate };
  }, [tasks]);

  const tasksByCategory = useMemo(() => {
    const categories: Category[] = ['work', 'personal', 'learning', 'fitness'];
    return categories.reduce((acc, category) => {
      acc[category] = filteredTasks.filter(task => task.category === category);
      return acc;
    }, {} as Record<Category, Task[]>);
  }, [filteredTasks]);

  return (
    <div className="app-container">
      <div className="header">
        <h1>TaskTrack</h1>
        <button 
          onClick={toggleTheme}
          className="theme-toggle"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
      
      <div className="stats-bar">
        <StatCard title="Total Tasks" value={stats.total} />
        <StatCard title="Active Tasks" value={stats.active} />
        <StatCard title="Completed Tasks" value={stats.completed} />
        <StatCard 
          title="Completion Rate" 
          value={`${stats.completionRate}%`}
          showProgress
          progressValue={stats.completionRate}
        />
      </div>
      
      <div className="add-task-section">
        <form className="add-task-form" onSubmit={addTask}>
          <div className="form-group">
            <label>Task Title *</label>
            <input 
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter task title..."
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Add task description (optional)..."
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="learning">Learning</option>
                <option value="fitness">Fitness</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select 
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </form>
      </div>
      
      <div className="filters-section">
        <button 
          className={`filter-btn ${filterCategory === 'all' ? 'active' : ''}`}
          onClick={() => setFilterCategory('all')}
        >
          All Categories
        </button>
        <button 
          className={`filter-btn ${filterCategory === 'work' ? 'active' : ''}`}
          onClick={() => setFilterCategory('work')}
        >
          Work
        </button>
        <button 
          className={`filter-btn ${filterCategory === 'personal' ? 'active' : ''}`}
          onClick={() => setFilterCategory('personal')}
        >
          Personal
        </button>
        <button 
          className={`filter-btn ${filterCategory === 'learning' ? 'active' : ''}`}
          onClick={() => setFilterCategory('learning')}
        >
          Learning
        </button>
        <button 
          className={`filter-btn ${filterCategory === 'fitness' ? 'active' : ''}`}
          onClick={() => setFilterCategory('fitness')}
        >
          Fitness
        </button>
        
        <div style={{ borderLeft: '1px solid var(--color-border)', height: '32px' }}></div>
        
        <button 
          className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => setFilterStatus('all')}
        >
          All Tasks
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'active' ? 'active' : ''}`}
          onClick={() => setFilterStatus('active')}
        >
          Active
        </button>
        <button 
          className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
          onClick={() => setFilterStatus('completed')}
        >
          Completed
        </button>
      </div>
      
      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3>No tasks found</h3>
            <p>Add a new task to get started!</p>
          </div>
        ) : (
          <>
            <CategorySection 
              category="work"
              tasks={tasksByCategory.work}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
            <CategorySection 
              category="personal"
              tasks={tasksByCategory.personal}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
            <CategorySection 
              category="learning"
              tasks={tasksByCategory.learning}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
            <CategorySection 
              category="fitness"
              tasks={tasksByCategory.fitness}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;