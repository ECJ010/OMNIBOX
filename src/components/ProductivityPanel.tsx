import React, { useState } from 'react';
import { 
  CheckSquare, 
  Calendar, 
  Download, 
  Plus, 
  Trash2, 
  Check, 
  ExternalLink,
  MessageSquare,
  FileText
} from 'lucide-react';
import { useMessages } from '../context/MessageContext';

export const ProductivityPanel: React.FC = () => {
  const { 
    messages, 
    tasks, 
    toggleTaskCompleted, 
    deleteTask, 
    addTaskManually,
    syncMeetingToCalendar,
    exportMessagesToCloud 
  } = useMessages();

  const [newTaskTitle, setNewTaskTitle] = useState('');

  const meetingInvites = messages.filter(m => m.meetingInvite);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    addTaskManually({
      title: newTaskTitle.trim(),
      senderName: 'User Created',
      platform: 'tasks',
      dueDate: 'Today',
      priority: 'high'
    });

    setNewTaskTitle('');
  };

  return (
    <div className="content-panel">
      <div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Productivity & Cloud Integration</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Convert messages into to-do tasks, sync extracted meeting invites to your calendar, and export chat archives to cloud storage.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {/* Task Creation & To-Do List Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <CheckSquare size={20} style={{ color: 'var(--primary)' }} />
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Actionable Tasks ({tasks.length})</h2>
            </div>
          </div>

          {/* Quick Task Creation Form */}
          <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <input
              type="text"
              className="search-input"
              style={{
                flex: 1,
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '0.5rem 0.75rem',
                fontSize: '0.85rem'
              }}
              placeholder="Add a new task..."
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
            />
            <button type="submit" className="btn-primary" style={{ height: 36, padding: '0 0.75rem' }}>
              <Plus size={15} />
              <span>Add</span>
            </button>
          </form>

          {/* Tasks List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {tasks.length > 0 ? (
              tasks.map(task => (
                <div
                  key={task.id}
                  style={{
                    backgroundColor: 'var(--bg-app)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.65rem 0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: task.completed ? 0.6 : 1
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <button
                      onClick={() => toggleTaskCompleted(task.id)}
                      className={`icon-btn ${task.completed ? 'active' : ''}`}
                      style={{ width: 26, height: 26, minWidth: 26, minHeight: 26 }}
                    >
                      <Check size={14} />
                    </button>
                    <div>
                      <span 
                        style={{ 
                          fontSize: '0.875rem', 
                          fontWeight: 600, 
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: 'var(--text-main)' 
                        }}
                      >
                        {task.title}
                      </span>
                      <div style={{ fontSize: '0.725rem', color: 'var(--text-subtle)' }}>
                        From: {task.senderName} • Due: {task.dueDate}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="icon-btn"
                    style={{ width: 26, height: 26, minWidth: 26, minHeight: 26 }}
                    title="Delete task"
                  >
                    <Trash2 size={13} style={{ color: 'var(--critical)' }} />
                  </button>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.85rem', textAlign: 'center', padding: '1rem' }}>
                No tasks created yet. Click "To-Do Task" on any message card to extract items.
              </p>
            )}
          </div>
        </div>

        {/* Extracted Calendar Meeting Invites Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
            <Calendar size={20} style={{ color: 'var(--high)' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Calendar Meeting Invites ({meetingInvites.length})</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {meetingInvites.map(msg => {
              const invite = msg.meetingInvite!;
              return (
                <div
                  key={msg.id}
                  style={{
                    backgroundColor: 'var(--bg-app)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {invite.title}
                    </h3>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
                      📅 {invite.date} at {invite.time} • {msg.senderName}
                    </div>
                  </div>

                  <button
                    onClick={() => syncMeetingToCalendar(msg.id)}
                    className={`btn-primary ${invite.syncedToCalendar ? 'btn-secondary' : ''}`}
                    style={{ height: 30, fontSize: '0.75rem', padding: '0 0.65rem' }}
                  >
                    <ExternalLink size={13} />
                    <span>{invite.syncedToCalendar ? 'Synced' : 'Sync Calendar'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cloud Export Center */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
            <Download size={20} style={{ color: 'var(--low)' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Cloud Storage Export Center</h2>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Export your cross-app message history, priority logs, and tasks into formatted Cloud JSON or Markdown archives.
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button onClick={() => exportMessagesToCloud('json')} className="btn-primary">
              <FileText size={15} />
              <span>Export Full Feed (JSON)</span>
            </button>
            <button onClick={() => exportMessagesToCloud('markdown')} className="btn-secondary">
              <MessageSquare size={15} />
              <span>Export Summary (Markdown)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
