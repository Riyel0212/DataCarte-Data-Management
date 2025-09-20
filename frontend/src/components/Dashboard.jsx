import React, { useEffect, useState } from 'react';

export default function Dashboard({ onOpenFile, onCreateNew }) {
  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('modified'); // 'name' or 'modified'

  const loadFiles = () => {
    const keys = Object.keys(localStorage).filter(
      (k) => k.startsWith('spreadsheet_file_') && !k.endsWith('_name')
    );
    
    const spreadsheets = keys
      .map((key) => {
        const name = localStorage.getItem(key + '_name') || 'Untitled Spreadsheet';
        const timestamp = key.split('_').pop();
        const lastModified = new Date(parseInt(timestamp) || Date.now());
        
        return {
          key,
          name,
          lastModified,
          size: localStorage.getItem(key)?.length || 0
        };
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return b.lastModified - a.lastModified;
      });
    
    setFiles(spreadsheets);
  };

  useEffect(() => {
    loadFiles();
  }, [sortBy]);

  const handleDeleteFile = (fileKey, fileName, event) => {
    event.stopPropagation();
    
    if (window.confirm(`Are you sure you want to delete "${fileName}"?\n\nThis action cannot be undone.`)) {
      localStorage.removeItem(fileKey);
      localStorage.removeItem(fileKey + '_name');
      loadFiles();
    }
  };

  const handleDuplicateFile = (fileKey, fileName, event) => {
    event.stopPropagation();
    
    try {
      const data = localStorage.getItem(fileKey);
      if (data) {
        const newKey = `spreadsheet_file_${Date.now()}`;
        const newName = `${fileName} (Copy)`;
        
        localStorage.setItem(newKey, data);
        localStorage.setItem(newKey + '_name', newName);
        loadFiles();
      }
    } catch (e) {
      alert('Error duplicating file', e);
    }
  };

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div style={{ 
      flex: 1,
      padding: '20px',
      backgroundColor: '#f8f9fa',
      overflow: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <h1 style={{
            fontSize: '32px',
            color: '#333',
            marginBottom: '10px',
            fontWeight: '300'
          }}>
            📊 Spreadsheet Dashboard
          </h1>
          <p style={{
            fontSize: '16px',
            color: '#666',
            margin: '0'
          }}>
            Create, edit, and manage your spreadsheets
          </p>
        </div>

        {/* Controls */}
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          marginBottom: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '15px',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <button
            onClick={onCreateNew}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,123,255,0.3)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#0056b3';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#007bff';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <span style={{ fontSize: '18px' }}>✨</span>
            Create New Spreadsheet
          </button>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
            <input
              type="text"
              placeholder="Search spreadsheets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '2px solid #e9ecef',
                borderRadius: '6px',
                fontSize: '14px',
                minWidth: '200px',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#007bff'}
              onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '2px solid #e9ecef',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="modified">Sort by Modified</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>
        </div>

        {/* Files List */}
        {filteredFiles.length === 0 ? (
          <div style={{
            backgroundColor: 'white',
            padding: '60px 20px',
            borderRadius: '10px',
            textAlign: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
          }}>
            {searchTerm ? (
              <>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>🔍</div>
                <h3 style={{ color: '#666', marginBottom: '10px', fontSize: '20px' }}>
                  No spreadsheets found matching "{searchTerm}"
                </h3>
                <p style={{ color: '#999', fontSize: '14px' }}>
                  Try adjusting your search term or create a new spreadsheet
                </p>
              </>
            ) : (
              <>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>📊</div>
                <h3 style={{ color: '#666', marginBottom: '10px', fontSize: '20px' }}>
                  No spreadsheets yet
                </h3>
                <p style={{ color: '#999', fontSize: '14px', marginBottom: '20px' }}>
                  Click "Create New Spreadsheet" to get started!
                </p>
                <button
                  onClick={onCreateNew}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Create Your First Spreadsheet
                </button>
              </>
            )}
          </div>
        ) : (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px'
            }}>
              <h3 style={{ color: '#333', margin: '0', fontSize: '18px' }}>
                {searchTerm ? `Search Results (${filteredFiles.length})` : `Your Spreadsheets (${filteredFiles.length})`}
              </h3>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '15px'
            }}>
              {filteredFiles.map((file) => (
                <div
                  key={file.key}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    overflow: 'hidden',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                    border: '2px solid transparent'
                  }}
                  onClick={() => onOpenFile(file.key, file.name)}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.borderColor = '#007bff';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'transparent';
                  }}
                >
                  {/* File Header */}
                  <div style={{
                    padding: '15px',
                    borderBottom: '1px solid #f1f3f4'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px'
                    }}>
                      <div style={{
                        fontSize: '24px',
                        flexShrink: 0,
                        marginTop: '2px'
                      }}>
                        📄
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{
                          margin: '0 0 8px 0',
                          fontSize: '16px',
                          fontWeight: '500',
                          color: '#333',
                          wordBreak: 'break-word'
                        }}>
                          {file.name}
                        </h4>
                        <div style={{
                          fontSize: '12px',
                          color: '#666',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}>
                          <div>Modified: {file.lastModified.toLocaleDateString()} at {file.lastModified.toLocaleTimeString()}</div>
                          <div>Size: {formatFileSize(file.size)}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* File Actions */}
                  <div style={{
                    padding: '12px 15px',
                    backgroundColor: '#f8f9fa',
                    display: 'flex',
                    gap: '8px',
                    justifyContent: 'flex-end'
                  }}>
                    <button
                      onClick={(e) => handleDuplicateFile(file.key, file.name, e)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        transition: 'background-color 0.2s ease'
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#218838'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
                      title={`Duplicate ${file.name}`}
                    >
                      📋 Copy
                    </button>
                    
                    <button
                      onClick={(e) => handleDeleteFile(file.key, file.name, e)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        transition: 'background-color 0.2s ease'
                      }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
                      title={`Delete ${file.name}`}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Info */}
        <div style={{
          marginTop: '40px',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          textAlign: 'center',
          color: '#666',
          fontSize: '14px'
        }}>
          <div style={{ marginBottom: '10px' }}>
            <strong>💡 Pro Tips:</strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
            <span>• Double-click cells to edit</span>
            <span>• Use arrow keys to navigate</span>
            <span>• Start formulas with = (e.g., =A1+B1)</span>
            <span>• Press Enter to confirm edits</span>
          </div>
        </div>
      </div>
    </div>
  );
}