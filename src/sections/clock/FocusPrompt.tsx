import { useState } from 'react';
import type { Task } from '../../types/models';
import { clockContent } from '../../content/clock';
import { focusNewTask, setFocus } from '../../data/taskActions';

const content = clockContent.focus;

// Kein Fokus gesetzt: frei eintippen oder eine Aufgabe von heute wählen
export function FocusPrompt({ suggestions }: { suggestions: Task[] }) {
  const [draft, setDraft] = useState('');

  return (
    <div className="focus focus--empty">
      <span className="label">{content.label}</span>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          focusNewTask(draft);
          setDraft('');
        }}
      >
        <input
          className="focus__input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={content.placeholder}
          aria-label={content.inputLabel}
        />
      </form>
      {suggestions.length > 0 && (
        <div className="focus__suggest">
          <span>{content.suggestions}</span>
          {suggestions.map((task) => (
            <button key={task.id} type="button" className="chip" onClick={() => setFocus(task.id)}>
              {task.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
