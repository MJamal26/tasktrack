import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  showProgress?: boolean;
  progressValue?: number;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  showProgress = false, 
  progressValue = 0 
}) => {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <div className="stat-value">{value}</div>
      {showProgress && (
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${progressValue}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};