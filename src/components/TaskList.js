import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, deleteTask, toggleTask, editTask, filter, setFilter, darkMode }) => {
  const getFilterCount = (filterType) => {
    switch (filterType) {
      case 'all':
        return tasks.length;
      case 'completed':
        return tasks.filter(task => task.completed).length;
      case 'pending':
        return tasks.filter(task => !task.completed).length;
      default:
        return 0;
    }
  };

  const filterButtons = [
    { id: 'all', label: 'All', icon: '📋' },
    { id: 'pending', label: 'Pending', icon: '⏳' },
    { id: 'completed', label: 'Completed', icon: '✅' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterButtons.map((filterBtn) => (
          <button
            key={filterBtn.id}
            onClick={() => setFilter(filterBtn.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              filter === filterBtn.id
                ? 'bg-blue-500 text-white shadow-md transform scale-105'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <span className="mr-2">{filterBtn.icon}</span>
            {filterBtn.label}
            <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
              filter === filterBtn.id
                ? 'bg-white bg-opacity-20'
                : 'bg-gray-200 dark:bg-gray-600'
            }`}>
              {getFilterCount(filterBtn.id)}
            </span>
          </button>
        ))}
      </div>

      {/* Tasks Container */}
      <Droppable droppableId="tasks">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[200px] transition-colors duration-200 rounded-lg p-2 ${
              snapshot.isDraggingOver
                ? 'bg-blue-50 dark:bg-blue-900 bg-opacity-20'
                : ''
            }`}
          >
            {tasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                  No tasks found
                </h3>
                <p className="text-gray-500 dark:text-gray-500">
                  {filter === 'all'
                    ? 'Start by adding a new task above!'
                    : filter === 'completed'
                    ? 'No completed tasks yet. Keep going!'
                    : 'No pending tasks. Great job!'}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {tasks.map((task, index) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    index={index}
                    deleteTask={deleteTask}
                    toggleTask={toggleTask}
                    editTask={editTask}
                    darkMode={darkMode}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </div>
        )}
      </Droppable>

      {/* Task Summary */}
      {tasks.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
            <span>
              Showing {tasks.length} of {getFilterCount('all')} tasks
            </span>
            <span>
              {getFilterCount('completed')} completed, {getFilterCount('pending')} pending
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
