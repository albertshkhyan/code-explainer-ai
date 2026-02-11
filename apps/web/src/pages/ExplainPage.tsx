import type { ReactElement } from 'react';
import { useState, useCallback, useMemo } from 'react';
import { ExplainLayout } from '../components/ExplainLayout';
import { Panel } from '../components/Panel';
import { CodeEditor } from '../components/CodeEditor';
import { ExplainControls } from '../components/ExplainControls';
import { ResultPanel } from '../components/result/ResultPanel';
import { useExplain } from '../hooks/useExplain';
import type { ExplainContext } from '../types/explain';
import {
  DEFAULT_LANGUAGE,
  DEFAULT_LEVEL,
  DEFAULT_FOCUS,
  INITIAL_CODE_SNIPPET,
} from '../constants/explain';

export function ExplainPage(): ReactElement {
  const [code, setCode] = useState<string>(INITIAL_CODE_SNIPPET);
  const [language, setLanguage] = useState<string>(DEFAULT_LANGUAGE);
  const [level, setLevel] = useState<string>(DEFAULT_LEVEL);
  const [focus, setFocus] = useState<string>(DEFAULT_FOCUS);

  const fallbackContext: ExplainContext = useMemo(
    () => ({
      language: language as ExplainContext['language'],
      level: level as ExplainContext['level'],
      focus: focus as ExplainContext['focus'],
    }),
    [language, level, focus],
  );

  const { explainState, explain } = useExplain({ fallbackContext });

  const handleExplain = useCallback(() => {
    explain({ code, language, level, focus });
  }, [code, language, level, focus, explain]);

  return (
    <ExplainLayout>
      <div className="grid h-full min-h-0 flex-1 grid-cols-1 gap-4 lg:gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <Panel title="Code" badgeLabel="Input" className="min-h-0">
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden">
            <CodeEditor
              value={code}
              language="typescript"
              onChange={setCode}
            />
            <ExplainControls
              language={language}
              level={level}
              focus={focus}
              isProcessing={explainState.status === 'processing'}
              onLanguageChange={setLanguage}
              onLevelChange={setLevel}
              onFocusChange={setFocus}
              onExplain={handleExplain}
            />
          </div>
        </Panel>

        <Panel
          title="Result"
          badgeLabel="Output"
          badgeTone="accent"
          className="mt-4 min-h-0 md:mt-0"
        >
          <ResultPanel explainState={explainState} />
        </Panel>
      </div>
    </ExplainLayout>
  );
}
