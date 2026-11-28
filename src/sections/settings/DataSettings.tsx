import { useRef } from 'react';
import { settingsContent } from '../../content/settings';
import { exportJson, importJson, resetData } from '../../data/backup';
import { toLocalDate } from '../../lib/dates';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';

const content = settingsContent.data;

// Backup als Datei speichern und laden, Inhalte leeren oder Beispiele laden
export function DataSettings() {
  const toast = useToast();
  const fileInput = useRef<HTMLInputElement>(null);

  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `cockpit-backup-${toLocalDate(new Date())}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importFile = async (file: File) => {
    try {
      importJson(await file.text());
      toast(content.imported, { tone: 'success' });
    } catch (error) {
      toast(error instanceof Error ? error.message : content.importFailed);
    }
  };

  return (
    <section className="setting-group">
      <h3 className="sublabel">{content.heading}</h3>
      <p className="hint">{content.hint}</p>
      <div className="data-actions">
        <button type="button" className="btn" onClick={exportFile}>
          <Icon name="download" size={16} />
          {content.export}
        </button>
        <button type="button" className="btn" onClick={() => fileInput.current?.click()}>
          <Icon name="upload" size={16} />
          {content.import}
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void importFile(file);
            event.target.value = '';
          }}
        />
      </div>
      <div className="data-actions">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            if (window.confirm(content.clearConfirm)) {
              resetData('empty');
              toast(content.cleared);
            }
          }}
        >
          {content.clear}
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            if (window.confirm(content.loadExamplesConfirm)) resetData('starter');
          }}
        >
          {content.loadExamples}
        </button>
      </div>
    </section>
  );
}
