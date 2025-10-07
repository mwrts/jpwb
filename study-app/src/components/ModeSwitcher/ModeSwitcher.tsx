import React from 'react';

type Mode = 'edit' | 'study';

interface ModeSwitcherProps {
  setMode: (mode: Mode) => void;
}

const ModeSwitcher: React.FC<ModeSwitcherProps> = ({ setMode }) => {
  return (
    <div>
      <button onClick={() => setMode('edit')}>Edit Mode</button>
      <button onClick={() => setMode('study')}>Study Mode</button>
    </div>
  );
};

export default ModeSwitcher;