import React from 'react';

const TaskStats = ({ tasks, darkMode }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const priorityStats = {
    high: tasks.filter(task => task.priority === 'high' && !task.completed).length,
    medium: tasks.filter(task => task.priority === 'medium' && !task.completed).length,
    low: tasks.filter(task => task.priority === 'low' && !task.completed).length,
  };

  const getCompletionColor = () => {
    if (completionRate >= 80) return 'text-green-600 dark:text-green-400';
    if (completionRate >= 50) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getProgressBarColor = () => {
    if (completionRate >= 80) return 'bg-green-500';
    if (completionRate >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Main Stats Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
          <svg
            className="w-5 h-5 mr-2 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          Task Statistics
        </h2>
        
        <div className="space-y-4">
          {/* Total Tasks */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Total Tasks</span>
            <span className="text-2xl font-bold text-gray-800 dark:text-white">{totalTasks}</span>
          </div>
          
          {/* Completed Tasks */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Completed</span>
            <span className="text-xl font-semibold text-green-600 dark:text-green-400">{completedTasks}</span>
          </div>
          
          {/* Pending Tasks */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Pending</span>
            <span className="text-xl font-semibold text-orange-600 dark:text-orange-400">{pendingTasks}</span>
          </div>
          
          {/* Completion Rate */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
              <span className={`text-lg font-semibold ${getCompletionColor()}`}>
                {completionRate}%
              </span>
            </div>
            
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${getProgressBarColor()}`}
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
          <svg
            className="w-5 h-5 mr-2 text-purple-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
            />
          </svg>
          Priority Breakdown
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span className="text-gray-600 dark:text-gray-400">High Priority</span>
            </div>
            <span className="font-semibold text-red-600 dark:text-red-400">{priorityStats.high}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span className="text-gray-600 dark:text-gray-400">Medium Priority</span>
            </div>
            <span className="font-semibold text-yellow-600 dark:text-yellow-400">{priorityStats.medium}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-gray-600 dark:text-gray-400">Low Priority</span>
            </div>
            <span className="font-semibold text-green-600 dark:text-green-400">{priorityStats.low}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
        
        <div className="space-y-2">
          <button className="w-full px-4 py-2 text-left bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors duration-200">
            📊 Export Tasks
          </button>
          <button className="w-full px-4 py-2 text-left bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-800 transition-colors duration-200">
            📤 Share List
          </button>
          <button className="w-full px-4 py-2 text-left bg-purple-50 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-800 transition-colors duration-200">
            ⚙️ Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;
