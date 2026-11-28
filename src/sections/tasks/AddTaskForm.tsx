import { useState } from 'react';
import type { TaskList } from '../../types/models';
import { tasksContent } from '../../content/tasks';
import { addTask } from '../../data/taskActions';
import { Icon } from '../../components/icon/Icon';

export function AddTaskForm({ list }: { list: TaskList }) {
  const [draft, setDraft] = useState('');
  const content = tasksContent.add[list];

  return (
    <form
      className="add-row"
      onSubmit={(event) => {
        event.preventDefault();
        if (!draft.trim()) return;
        addTask(draft, list);
        setDraft('');
      }}
    >
      <input
        className="add-row__input"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={content.placeholder}
        aria-label={content.label}
      />
      <button type="submit" className="icon-btn icon-btn--strong" aria-label={tasksContent.add.submit}>
        <Icon name="plus" size={16} />
      </button>
    </form>
  );
}
