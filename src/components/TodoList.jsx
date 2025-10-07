import React, { useState, useEffect } from 'react';

const TodoList = () => {
  // State management
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const [theme, setTheme] = useState('light');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  // Show notification toast
  const showToast = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    const savedTheme = localStorage.getItem('todoTheme');
    
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        setTasks([]);
      }
    }
    
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save theme to localStorage whenever theme changes
  useEffect(() => {
    localStorage.setItem('todoTheme', theme);
  }, [theme]);

  // Add new task
  const addTask = () => {
    if (inputValue.trim() === '') {
      showToast('⚠️ Please enter a task!');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: inputValue.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks(prev => [newTask, ...prev]);
    setInputValue('');
    showToast('✅ Task added successfully!');
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
    showToast('🗑️ Task deleted!');
  };

  // Toggle task completion
  const toggleTaskCompletion = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Clear all completed tasks
  const clearCompleted = () => {
    const completedCount = tasks.filter(task => task.completed).length;
    setTasks(prev => prev.filter(task => !task.completed));
    showToast(`🧹 Cleared ${completedCount} completed task${completedCount !== 1 ? 's' : ''}!`);
  };

  // Handle input key press (Enter to add)
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'pending':
        return !task.completed;
      default:
        return true;
    }
  });

  // Task statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Theme styles
  const themeStyles = {
    light: {
      background: '#f8fafc',
      cardBackground: '#ffffff',
      text: '#1e293b',
      secondaryText: '#64748b',
      border: '#e2e8f0',
      inputBackground: '#ffffff',
      buttonPrimary: '#3b82f6',
      buttonSecondary: '#6b7280',
      hover: '#f1f5f9'
    },
    dark: {
      background: '#0f172a',
      cardBackground: '#1e293b',
      text: '#f1f5f9',
      secondaryText: '#94a3b8',
      border: '#334155',
      inputBackground: '#334155',
      buttonPrimary: '#60a5fa',
      buttonSecondary: '#9ca3af',
      hover: '#1e293b'
    }
  };

  const currentTheme = themeStyles[theme];

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: currentTheme.background,
      color: currentTheme.text,
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              📝 Todo List
            </h1>
            <button
              onClick={toggleTheme}
              style={{
                backgroundColor: 'transparent',
                border: `2px solid ${currentTheme.border}`,
                color: currentTheme.text,
                padding: '8px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1.2rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = currentTheme.hover;
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
          <p style={{
            color: currentTheme.secondaryText,
            fontSize: '1.1rem'
          }}>
            Your tasks are saved automatically
          </p>
        </div>

        {/* Add Task Section */}
        <div style={{
          backgroundColor: currentTheme.cardBackground,
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${currentTheme.border}`
        }}>
          <div style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '15px'
          }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a new task..."
              style={{
                flex: 1,
                padding: '12px 16px',
                border: `2px solid ${currentTheme.border}`,
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: currentTheme.inputBackground,
                color: currentTheme.text,
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = currentTheme.buttonPrimary;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = currentTheme.border;
              }}
            />
            <button
              onClick={addTask}
              style={{
                backgroundColor: currentTheme.buttonPrimary,
                color: 'white',
                border: 'none',
                padding: '12px 20px',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                minWidth: '80px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Add
            </button>
          </div>
          <div style={{
            fontSize: '0.8rem',
            color: currentTheme.secondaryText,
            textAlign: 'center'
          }}>
            💡 Press Enter to quickly add tasks
          </div>
        </div>

        {/* Statistics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          marginBottom: '20px'
        }}>
          <div style={{
            backgroundColor: currentTheme.cardBackground,
            padding: '15px',
            borderRadius: '8px',
            textAlign: 'center',
            border: `1px solid ${currentTheme.border}`
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: currentTheme.buttonPrimary }}>
              {totalTasks}
            </div>
            <div style={{ fontSize: '0.8rem', color: currentTheme.secondaryText }}>Total</div>
          </div>
          <div style={{
            backgroundColor: currentTheme.cardBackground,
            padding: '15px',
            borderRadius: '8px',
            textAlign: 'center',
            border: `1px solid ${currentTheme.border}`
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>
              {completedTasks}
            </div>
            <div style={{ fontSize: '0.8rem', color: currentTheme.secondaryText }}>Completed</div>
          </div>
          <div style={{
            backgroundColor: currentTheme.cardBackground,
            padding: '15px',
            borderRadius: '8px',
            textAlign: 'center',
            border: `1px solid ${currentTheme.border}`
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b' }}>
              {pendingTasks}
            </div>
            <div style={{ fontSize: '0.8rem', color: currentTheme.secondaryText }}>Pending</div>
          </div>
        </div>

        {/* Filter and Clear Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div style={{
            display: 'flex',
            gap: '5px',
            backgroundColor: currentTheme.cardBackground,
            padding: '5px',
            borderRadius: '8px',
            border: `1px solid ${currentTheme.border}`
          }}>
            {['all', 'pending', 'completed'].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: filter === filterType ? currentTheme.buttonPrimary : 'transparent',
                  color: filter === filterType ? 'white' : currentTheme.text,
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  textTransform: 'capitalize'
                }}
              >
                {filterType}
              </button>
            ))}
          </div>

          {completedTasks > 0 && (
            <button
              onClick={clearCompleted}
              style={{
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Clear Completed ({completedTasks})
            </button>
          )}
        </div>

        {/* Task List */}
        <div style={{
          backgroundColor: currentTheme.cardBackground,
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${currentTheme.border}`,
          minHeight: '200px'
        }}>
          {filteredTasks.length === 0 ? (
            <div style={{
              textAlign: 'center',
              color: currentTheme.secondaryText,
              padding: '40px 20px'
            }}>
              {tasks.length === 0 ? (
                <>
                  <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📝</div>
                  <div style={{ fontSize: '1.1rem', marginBottom: '5px' }}>No tasks yet</div>
                  <div style={{ fontSize: '0.9rem' }}>Add your first task above to get started!</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🔍</div>
                  <div style={{ fontSize: '1.1rem', marginBottom: '5px' }}>No tasks match your filter</div>
                  <div style={{ fontSize: '0.9rem' }}>Try changing the filter or add new tasks</div>
                </>
              )}
            </div>
          ) : (
            <div style={{
              maxHeight: '400px',
              overflowY: 'auto'
            }}>
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '15px',
                    borderBottom: `1px solid ${currentTheme.border}`,
                    transition: 'all 0.3s ease',
                    backgroundColor: task.completed ? `${currentTheme.hover}80` : 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = currentTheme.hover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = task.completed ? `${currentTheme.hover}80` : 'transparent';
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flex: 1
                  }}>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTaskCompletion(task.id)}
                      style={{
                        width: '18px',
                        height: '18px',
                        cursor: 'pointer'
                      }}
                    />
                    <span style={{
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? currentTheme.secondaryText : currentTheme.text,
                      opacity: task.completed ? 0.7 : 1,
                      flex: 1,
                      wordBreak: 'break-word'
                    }}>
                      {task.title}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: '#ef4444',
                      cursor: 'pointer',
                      padding: '5px',
                      borderRadius: '4px',
                      fontSize: '1.1rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#fef2f2';
                      e.target.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.transform = 'scale(1)';
                    }}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div style={{
          marginTop: '20px',
          textAlign: 'center',
          color: currentTheme.secondaryText,
          fontSize: '0.8rem'
        }}>
          <div style={{ marginBottom: '5px' }}>
            💾 Data automatically saved to localStorage
          </div>
          <div>
            {totalTasks > 0 && (
              `You've completed ${completedTasks} of ${totalTasks} tasks (${Math.round((completedTasks / totalTasks) * 100)}%)`
            )}
          </div>
        </div>

        {/* Notification Toast */}
        {showNotification && (
          <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: currentTheme.cardBackground,
            color: currentTheme.text,
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            border: `1px solid ${currentTheme.border}`,
            zIndex: 1000,
            animation: 'slideIn 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ fontSize: '1.2rem' }}>
              {notificationMessage.includes('✅') ? '✅' : 
               notificationMessage.includes('🗑️') ? '🗑️' :
               notificationMessage.includes('🧹') ? '🧹' : '⚠️'}
            </span>
            <span style={{ fontWeight: 'bold' }}>
              {notificationMessage.replace(/[✅🗑️🧹⚠️]/g, '').trim()}
            </span>
          </div>
        )}
      </div>

      {/* CSS Animation */}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
};

export default TodoList;