import React from 'react';

interface CustomizationPanelProps {
  fontFamily: string;
  setFontFamily: (font: string) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  fontFamily,
  setFontFamily,
  fontSize,
  setFontSize,
}) => {
  const fontOptions = ['sans-serif', 'serif', 'monospace'];

  return (
    <div>
      <h3>Customization</h3>
      <div>
        <label>Font Family:</label>
        <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
          {fontOptions.map((font) => (
            <option key={font} value={font}>
              {font}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Font Size:</label>
        <input
          type="number"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
        />
      </div>
    </div>
  );
};

export default CustomizationPanel;