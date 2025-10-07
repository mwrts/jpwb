import React from 'react';
import { File } from '../../App';

interface EditorProps {
  file: File;
  updateContent: (content: string) => void;
}

const Editor: React.FC<EditorProps> = ({ file, updateContent }) => {
  return (
    <div>
      <textarea
        style={{ width: '100%', height: '300px', backgroundColor: '#333', color: '#fff' }}
        value={file.content}
        onChange={(e) => updateContent(e.target.value)}
      />
    </div>
  );
};

export default Editor;