import React, { useState, useEffect } from 'react';

export interface AIConfig {
  proxyUrl: string;
  apiKey: string;
  model: string;
}

interface SettingsProps {
  setConfig: (config: AIConfig) => void;
}

const Settings: React.FC<SettingsProps> = ({ setConfig }) => {
  const [localConfig, setLocalConfig] = useState<AIConfig>({
    proxyUrl: '',
    apiKey: '',
    model: '',
  });

  useEffect(() => {
    const savedConfig = localStorage.getItem('aiConfig');
    if (savedConfig) {
      setLocalConfig(JSON.parse(savedConfig));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalConfig({ ...localConfig, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem('aiConfig', JSON.stringify(localConfig));
    setConfig(localConfig);
    alert('Settings saved!');
  };

  return (
    <div>
      <h2>AI Settings</h2>
      <input
        type="text"
        name="proxyUrl"
        placeholder="Proxy URL"
        value={localConfig.proxyUrl}
        onChange={handleChange}
      />
      <input
        type="text"
        name="apiKey"
        placeholder="API Key"
        value={localConfig.apiKey}
        onChange={handleChange}
      />
      <input
        type="text"
        name="model"
        placeholder="Model Name"
        value={localConfig.model}
        onChange={handleChange}
      />
      <button onClick={handleSave}>Save Settings</button>
    </div>
  );
};

export default Settings;