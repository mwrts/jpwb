import React, { useState } from 'react';
import { File } from '../../App';

interface FileManagerProps {
  files: File[];
  createFile: (name: string) => void;
  openFile: (id: string) => void;
}

const FileManager: React.FC<FileManagerProps> = ({ files, createFile, openFile }) => {
  const [newFileName, setNewFileName] = useState('');

  const handleCreateFile = () => {
    if (newFileName.trim()) {
      createFile(newFileName);
      setNewFileName('');
    }
  };

  return (
    <div>
      <h2>File Manager</h2>
      <input
        type="text"
        value={newFileName}
        onChange={(e) => setNewFileName(e.target.value)}
        placeholder="New file name"
      />
      <button onClick={handleCreateFile}>Create New File</button>
      <ul>
        {files.map((file) => (
          <li key={file.id} onClick={() => openFile(file.id)}>
            {file.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileManager;