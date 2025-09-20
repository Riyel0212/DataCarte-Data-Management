import React, { useState } from 'react';
import Dashboard from '../components/Dashboard';
import SpreadsheetEditor from '../components/SpreadsheetEditor';

export default function UserHomePage() {
  const [currentFileKey, setCurrentFileKey] = useState(null);
  const [currentFileName, setCurrentFileName] = useState('Untitled Spreadsheet');
  const [currentFileData, setCurrentFileData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const openFile = (fileKey, fileName) => {
    const dataString = localStorage.getItem(fileKey);
    let data = null;
    
    try {
      if (dataString) {
        data = JSON.parse(dataString);
      }
    } catch (e) {
      console.error('Failed to parse file data:', e);
      data = null;
    }
    
    setCurrentFileKey(fileKey);
    setCurrentFileName(fileName);
    setCurrentFileData(data);
    setIsEditing(true);
  };

  const createNewFile = () => {
    const Timestamp = Date.now();
    const newFileName = `Untitled Spreadsheet`;
    
    setCurrentFileKey(null);
    setCurrentFileName(newFileName);
    setCurrentFileData(null);
    setIsEditing(true);
  };

  const goBackToDashboard = () => {
    setCurrentFileKey(null);
    setCurrentFileName('Untitled Spreadsheet');
    setCurrentFileData(null);
    setIsEditing(false);
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      backgroundColor: '#f8f9fa'
    }}>
      <div style={{ 
        flex: 1, 
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {!isEditing ? (
          <Dashboard 
            onOpenFile={openFile} 
            onCreateNew={createNewFile} 
          />
        ) : (
          <SpreadsheetEditor
            fileKey={currentFileKey}
            fileNameInit={currentFileName}
            initialData={currentFileData}
            onBack={goBackToDashboard}
          />
        )}
      </div>
    </div>
  );
}