import React from 'react';
import { Task, Category } from '../types';
import { TaskCard } from './TaskCard';

interface CategorySectionProps {
  category: Category;
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const categoryNames: Record<Category, string> = {
  work: 'Work',
  personal: 'Personal',
  learning: 'Learning',
  fitness: 'Fitness'
};

export const CategorySection: React.FC<CategorySectionProps> = ({ 
  category, 
  tasks, 
  onToggle, 
  onDelete 
}) => {
  if (tasks.length === 0) return null;

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = (completedCount / tasks.length) * 100;

  return (
    <div className={`category-section category-${category}`}>
      <div className="category-header">
        <div className="category-title">
          {categoryNames[category]}
          <span className="category-badge">
            {completedCount}/{tasks.length}
          </span>
        </div>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
      <div className="task-list" style={{ marginTop: 'var(--space-16)' }}>
        {tasks.map(task => (
          <TaskCard 
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};