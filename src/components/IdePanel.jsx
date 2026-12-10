import { useEffect, useState } from 'react';
import Split from 'react-split';
import CodeEditor from './CodeEditor';
import { Icon } from './art/Illustrations';
import Bit from './art/Bit';
import { isJavaFileName, joinFiles, newClassFile, parseFiles } from '../utils/javaFiles';
import { WEB_FILES, keyOfFile, parseWeb, joinWeb } from '../utils/webFiles';

const WEB_MODES = { 'index.html': 'html', 'style.css': 'css', 'script.js': 'javascript' };

const LANGUAGES = [
  { id: 'python', label: 'Python', file: 'main.py' },
  { id: 'java', label: 'Java', file: 'Main.java' },
];

/**
 * Editor on top, terminal below. Both gutters drag.
 * Parent owns code/language/output so lesson navigation can reset them.
 */
export default function IdePanel({
  language, onLanguageChange, code, onCodeChange, onReset,
  onRun, onStop, isRunning, output, stdin, onStdinChange,
  onCheck, checkLabel = 'Run checks', canCheck = true,
  view = 'both',
}) {
  const [showInput, setShowInput] = useState(false);
  const current = LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];

  // Java programs can have one file per class. The code stays one string with file markers (utils/javaFiles.js);
  // the tabs below edit one file of it at a time.
  const files = language === 'java' ? parseFiles(code) : null;
  const [active, setActive] = useState(null);
  const [naming, setNaming] = useState(null);           // { mode: 'add' | 'rename', from, value }
  const shown = files ? (files.find((f) => f.name === active) || files[0]) : null;
  // Web lessons: three fixed files (utils/webFiles.js), one tab each.
  const isWeb = language === 'web';
  const web = isWeb ? parseWeb(code) : null;
  const [webTab, setWebTab] = useState('index.html');
  const editWeb = (content) => onCodeChange(joinWeb({ ...web, [keyOfFile(webTab)]: content }));
  useEffect(() => { if (files && !files.some((f) => f.name === active)) setActive(files[0].name); }, [code, language]); // eslint-disable-line react-hooks/exhaustive-deps
  const setFiles = (next) => onCodeChange(joinFiles(next));
  const editFile = (content) => setFiles(files.map((f) => (f.name === shown.name ? { ...f, content } : f)));
  const finishNaming = () => {
    if (!naming) return;
    let name = naming.value.trim();
    if (name && !name.endsWith('.java')) name += '.java';
    name = name.charAt(0).toUpperCase() + name.slice(1);
    const clash = files.some((f) => f.name === name && f.name !== naming.from);
    if (!isJavaFileName(name) || clash) { setNaming(null); return; }
    if (naming.mode === 'add') {
      setFiles([...files, newClassFile(name)]);
    } else if (name !== naming.from) {
      const oldClass = naming.from.replace(/\.java$/, ''); const newClass = name.replace(/\.java$/, '');
      setFiles(files.map((f) => (f.name === naming.from
        ? { name, content: f.content.replace(new RegExp(`\\b(class|interface|enum|record)\\s+${oldClass}\\b`), `$1 ${newClass}`) }
        : f)));
    }
    setActive(name);
    setNaming(null);
  };
  const removeFile = (name) => {
    if (files.length < 2 || !window.confirm(`Delete ${name}? Its code will be lost.`)) return;
    setFiles(files.filter((f) => f.name !== name));
    if (active === name) setActive(files[0].name === name ? files[1].name : files[0].name);
  };
  const failed = /Traceback|Error|error:|Exception|FAIL  |checks failed/.test(output || '');
  const passed = /ALL CHECKS PASSED/.test(output || '');
  const status = isRunning ? 'run' : !output ? 'idle' : failed ? 'error' : 'ok';
  const statusText = { run: 'Running', idle: 'Ready', error: 'Finished with errors', ok: passed ? 'All checks passed' : 'Finished' }[status];

  const toolbar = (
    <div className="ide__bar">
      <span className="ide__file">{isWeb ? 'Web page' : files ? `${files.length} file${files.length === 1 ? '' : 's'}` : current.file}</span>
      {isWeb ? <span className="ide__select ide__select--static">HTML · CSS · JS</span> : (
        <select className="ide__select" value={language} onChange={(e) => onLanguageChange(e.target.value)} aria-label="Language">
          {LANGUAGES.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
        </select>
      )}
      <div className="ide__spacer" />
      {view !== 'terminal' && <button type="button" className="ide__btn" onClick={onReset}>Reset</button>}
      {onCheck && (
        <button type="button" className="ide__btn ide__btn--accent" onClick={onCheck} disabled={isRunning || !canCheck} title={canCheck ? '' : 'Checks run on Python'}>
          {checkLabel}
        </button>
      )}
      {isRunning && onStop ? (
        <button type="button" className="ide__run ide__run--stop" onClick={onStop}>Stop</button>
      ) : (
        <button type="button" className="ide__run" onClick={onRun} disabled={isRunning}>
          <Icon name="play" size={14} /> {isRunning ? 'Running' : 'Run'}
        </button>
      )}
    </div>
  );

  const tabs = files && (
    <div className="ide__files" role="tablist" aria-label="Java files">
      {files.map((f) => (
        naming?.mode === 'rename' && naming.from === f.name ? (
          <input key={f.name} className="ide__fname" autoFocus value={naming.value} onChange={(e) => setNaming({ ...naming, value: e.target.value })}
            onBlur={finishNaming} onKeyDown={(e) => { if (e.key === 'Enter') finishNaming(); if (e.key === 'Escape') setNaming(null); }} aria-label="New file name" />
        ) : (
          <span key={f.name} className={`ide__ftab ${f.name === shown.name ? 'is-on' : ''}`}>
            <button type="button" role="tab" aria-selected={f.name === shown.name} onClick={() => setActive(f.name)}
              onDoubleClick={() => setNaming({ mode: 'rename', from: f.name, value: f.name.replace(/\.java$/, '') })} title="Double-click to rename">
              {f.name}
            </button>
            {files.length > 1 && <button type="button" className="ide__fx" onClick={() => removeFile(f.name)} aria-label={`Delete ${f.name}`}>×</button>}
          </span>
        )
      ))}
      {naming?.mode === 'add' ? (
        <input className="ide__fname" autoFocus placeholder="ClassName" value={naming.value} onChange={(e) => setNaming({ ...naming, value: e.target.value })}
          onBlur={finishNaming} onKeyDown={(e) => { if (e.key === 'Enter') finishNaming(); if (e.key === 'Escape') setNaming(null); }} aria-label="New class name" />
      ) : (
        <button type="button" className="ide__fadd" onClick={() => setNaming({ mode: 'add', value: '' })} title="New class file">+ class</button>
      )}
    </div>
  );

  const webTabs = isWeb && (
    <div className="ide__files" role="tablist" aria-label="Files">
      {WEB_FILES.map((name) => (
        <span key={name} className={`ide__ftab ${name === webTab ? 'is-on' : ''}`}>
          <button type="button" role="tab" aria-selected={name === webTab} onClick={() => setWebTab(name)}>{name}</button>
        </span>
      ))}
    </div>
  );

  const editor = isWeb ? (
    <div className="ide__editor">
      {webTabs}
      <CodeEditor key={webTab} code={web[keyOfFile(webTab)]} language={WEB_MODES[webTab]} onChange={editWeb} />
    </div>
  ) : (
    <div className="ide__editor">
      {tabs}
      <CodeEditor code={files ? shown.content : code} language={language} onChange={files ? editFile : onCodeChange} />
    </div>
  );

  const terminal = (
    <div className="terminal">
      <div className="terminal__bar">
        <span className="terminal__title">
          <Bit mood={status === 'run' ? 'think' : status === 'error' ? 'sad' : status === 'ok' ? 'happy' : 'idle'} size={26} />
          Terminal
          <em className="terminal__mood">{statusText}</em>
        </span>
        {!isWeb && (
          <button type="button" className="ide__btn" onClick={() => setShowInput((v) => !v)}>
            {showInput ? 'Hide input' : 'Input'}
          </button>
        )}
      </div>
      {showInput && (
        <textarea
          className="terminal__stdin"
          value={stdin}
          onChange={(e) => onStdinChange(e.target.value)}
          placeholder="Text for input() / Scanner, one answer per line"
          rows={2}
          spellCheck={false}
        />
      )}
      <pre className="terminal__out" aria-live="polite">{output || (isWeb ? 'Press Run to see your page. console.log output shows up here.' : 'Press Run to see your output here.')}</pre>
    </div>
  );

  if (view === 'code') return <div className="ide ide--single">{toolbar}{editor}</div>;
  if (view === 'terminal') return <div className="ide ide--single">{toolbar}{terminal}</div>;

  return (
    <div className="ide">
      {toolbar}
      <Split className="split split--v" direction="vertical" sizes={[62, 38]} minSize={[120, 80]} gutterSize={8} snapOffset={0}>
        {editor}
        {terminal}
      </Split>
    </div>
  );
}
