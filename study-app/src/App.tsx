import React, { useState, useEffect } from 'react';
import FileManager from './components/FileManager/FileManager';
import Editor from './components/Editor/Editor';
import StudyView from './components/StudyView/StudyView';
import ModeSwitcher from './components/ModeSwitcher/ModeSwitcher';
import Settings, { AIConfig } from './components/Settings/Settings';
import CustomizationPanel from './components/CustomizationPanel/CustomizationPanel';
import './styles/global.css';

type Mode = 'edit' | 'study';

export interface File {
  id: string;
  name: string;
  content: string;
}

export interface WordClassification {
  [word: string]: 'learning' | 'learnt';
}

function App() {
  const [mode, setMode] = useState<Mode>('edit');
  const [files, setFiles] = useState<File[]>([]);
  const [activeFile, setActiveFile] = useState<File | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [aiConfig, setAiConfig] = useState<AIConfig | null>(null);
  const [wordClassifications, setWordClassifications] = useState<WordClassification>({});
  const [fontFamily, setFontFamily] = useState('sans-serif');
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    const savedFiles = localStorage.getItem('files');
    if (savedFiles) setFiles(JSON.parse(savedFiles));

    const savedConfig = localStorage.getItem('aiConfig');
    if (savedConfig) setAiConfig(JSON.parse(savedConfig));

    const savedClassifications = localStorage.getItem('wordClassifications');
    if (savedClassifications) setWordClassifications(JSON.parse(savedClassifications));

    const savedFontFamily = localStorage.getItem('fontFamily');
    if (savedFontFamily) setFontFamily(savedFontFamily);

    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) setFontSize(Number(savedFontSize));
  }, []);

  const handleSetFontFamily = (font: string) => {
    setFontFamily(font);
    localStorage.setItem('fontFamily', font);
  };

  const handleSetFontSize = (size: number) => {
    setFontSize(size);
    localStorage.setItem('fontSize', String(size));
  };

  const createFile = (name: string) => {
    const newFile: File = { id: Date.now().toString(), name, content: '' };
    const updatedFiles = [...files, newFile];
    setFiles(updatedFiles);
    setActiveFile(newFile);
    localStorage.setItem('files', JSON.stringify(updatedFiles));
  };

  const openFile = (id: string) => {
    const file = files.find((f) => f.id === id);
    if (file) setActiveFile(file);
  };

  const updateFileContent = (content: string) => {
    if (activeFile) {
      const updatedFile = { ...activeFile, content };
      const updatedFiles = files.map((f) => (f.id === activeFile.id ? updatedFile : f));
      setFiles(updatedFiles);
      setActiveFile(updatedFile);
      localStorage.setItem('files', JSON.stringify(updatedFiles));
    }
  };

  const classifyWord = (word: string, classification: 'learning' | 'learnt') => {
    const updatedClassifications = { ...wordClassifications, [word]: classification };
    setWordClassifications(updatedClassifications);
    localStorage.setItem('wordClassifications', JSON.stringify(updatedClassifications));
  };

  return (
    <div className="App" style={{ fontFamily, fontSize: `${fontSize}px` }}>
      <header className="App-header">
        <h1>Study App</h1>
        <button onClick={() => setShowSettings(!showSettings)}>Settings</button>
        <ModeSwitcher setMode={setMode} />
      </header>
      <main>
        {showSettings && <Settings setConfig={setAiConfig} />}
        <CustomizationPanel
          fontFamily={fontFamily}
          setFontFamily={handleSetFontFamily}
          fontSize={fontSize}
          setFontSize={handleSetFontSize}
        />
        <FileManager files={files} createFile={createFile} openFile={openFile} />
        {activeFile && (
          <>
            <h2>{activeFile.name}</h2>
            {mode === 'edit' ? (
              <Editor file={activeFile} updateContent={updateFileContent} />
            ) : (
              <StudyView
                file={activeFile}
                aiConfig={aiConfig}
                wordClassifications={wordClassifications}
                classifyWord={classifyWord}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;