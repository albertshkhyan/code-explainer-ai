import type { ReactElement } from 'react';
import { Editor } from '@monaco-editor/react';
import { EDITOR_FONT_SIZE, MIN_PANEL_HEIGHT_PX } from '../constants/ui';

type CodeEditorProps = {
  readonly value: string;
  readonly language: string;
  readonly onChange: (value: string) => void;
};

export function CodeEditor({
  value,
  language,
  onChange,
}: CodeEditorProps): ReactElement {
  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-black/40"
      style={{ minHeight: MIN_PANEL_HEIGHT_PX }}
    >
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-2 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-medium">Editor</span>
        </div>
        <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide">
          {language}
        </span>
      </div>

      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage={language}
          value={value}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: EDITOR_FONT_SIZE,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
          onChange={(nextValue: string | undefined) => {
            onChange(nextValue ?? '');
          }}
        />
      </div>
    </div>
  );
}

