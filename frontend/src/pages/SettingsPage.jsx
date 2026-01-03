import React, { useState } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    autoBackup: false,
    theme: 'light',
    language: 'en'
  });

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSave = () => {
    // In a real app, this would save to backend
    alert('Settings saved successfully!');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Settings</h2>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3>Notifications</h3>
          <div className="setting-item">
            <label className="setting-label">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              />
              Email Notifications
            </label>
            <p className="setting-description">Receive email notifications for important updates</p>
          </div>
        </div>

        <div className="settings-section">
          <h3>System Preferences</h3>
          <div className="setting-item">
            <label className="setting-label">
              <input
                type="checkbox"
                checked={settings.autoBackup}
                onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
              />
              Automatic Backup
            </label>
            <p className="setting-description">Automatically backup data daily</p>
          </div>

          <div className="setting-item">
            <label className="setting-label">Theme:</label>
            <select
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
              className="form-select"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <div className="setting-item">
            <label className="setting-label">Language:</label>
            <select
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="form-select"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h3>Account Security</h3>
          <div className="setting-item">
            <button className="btn btn-secondary">Change Password</button>
            <p className="setting-description">Update your account password</p>
          </div>

          <div className="setting-item">
            <button className="btn btn-secondary">Two-Factor Authentication</button>
            <p className="setting-description">Add an extra layer of security</p>
          </div>
        </div>

        <div className="settings-section">
          <h3>Data Management</h3>
          <div className="setting-item">
            <button className="btn btn-warning">Export Data</button>
            <p className="setting-description">Download all employee data as CSV</p>
          </div>

          <div className="setting-item">
            <button className="btn btn-danger">Reset System</button>
            <p className="setting-description">⚠️ This will delete all data. Use with caution!</p>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            Save Settings
          </button>
          <button className="btn btn-secondary" onClick={() => window.location.reload()}>
            Reset Changes
          </button>
        </div>
      </div>
    </div>
  );
}



