import React, { useState, useRef, useEffect, useCallback } from 'react';

const ROWS = 50;
const COLS = 26;

// Helper functions for column/row conversions
const getColumnLabel = (index) => String.fromCharCode(65 + index);
const getCellId = (row, col) => `${getColumnLabel(col)}${row + 1}`;

export default function SpreadsheetEditor({ fileKey, fileNameInit, initialData, onBack }) {
  const [fileName, setFileName] = useState(fileNameInit || 'Untitled Spreadsheet');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedCell, setSelectedCell] = useState({ row: 0, col: 0 });
  const [editingCell, setEditingCell] = useState(null);
  const [formulaBarValue, setFormulaBarValue] = useState('');
  
  // Initialize spreadsheet data
  const initializeData = () => {
    if (initialData && Array.isArray(initialData)) {
      return initialData;
    }
    
    const data = [];
    for (let i = 0; i < ROWS; i++) {
      const row = [];
      for (let j = 0; j < COLS; j++) {
        row.push({ value: '', formula: '', style: {} });
      }
      data.push(row);
    }
    return data;
  };

  const [data, setData] = useState(initializeData);
  const tableRef = useRef(null);
  const inputRef = useRef(null);

  // Update formula bar when selected cell changes
  useEffect(() => {
    const cell = data[selectedCell.row][selectedCell.col];
    setFormulaBarValue(cell.formula || cell.value || '');
  }, [selectedCell, data]);

  // Simple formula evaluation
  const evaluateFormula = useCallback((formula, cellData) => {
    if (!formula.startsWith('=')) return formula;
    
    try {
      let expression = formula.substring(1);
      
      // Replace cell references (A1, B2, etc.) with their values
      expression = expression.replace(/[A-Z]\d+/g, (match) => {
        const col = match.charCodeAt(0) - 65;
        const row = parseInt(match.substring(1)) - 1;
        if (row < ROWS && col < COLS && cellData[row] && cellData[row][col]) {
          const value = cellData[row][col].value;
          return isNaN(value) ? `"${value}"` : value || 0;
        }
        return 0;
      });
      
      // Basic math operations (be careful with eval in production!)
      // In a real app, you'd use a proper formula parser
      const result = Function(`"use strict"; return (${expression})`)();
      return isNaN(result) ? formula : result;
    } catch (e) {
      return '#ERROR';
    }
  }, []);

  const updateCell = useCallback((row, col, value, isFormula = false) => {
    setData(prevData => {
      const newData = prevData.map(r => [...r.map(c => ({ ...c }))]);
      const cell = newData[row][col];
      
      if (isFormula) {
        cell.formula = value;
        cell.value = evaluateFormula(value, newData);
      } else {
        cell.value = value;
        cell.formula = '';
      }
      
      return newData;
    });
  }, [evaluateFormula]);

  const handleCellClick = (row, col) => {
    if (editingCell) {
      const { row: editRow, col: editCol } = editingCell;
      const value = inputRef.current?.value || '';
      updateCell(editRow, editCol, value, value.startsWith('='));
      setEditingCell(null);
    }
    setSelectedCell({ row, col });
  };

  const handleCellDoubleClick = (row, col) => {
    setEditingCell({ row, col });
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleFormulaBarChange = (e) => {
    const value = e.target.value;
    setFormulaBarValue(value);
  };

  const handleFormulaBarSubmit = () => {
    updateCell(selectedCell.row, selectedCell.col, formulaBarValue, formulaBarValue.startsWith('='));
  };

  const handleKeyDown = (e) => {
    if (editingCell) return;
    
    const { row, col } = selectedCell;
    let newRow = row;
    let newCol = col;
    
    switch (e.key) {
      case 'ArrowUp':
        newRow = Math.max(0, row - 1);
        break;
      case 'ArrowDown':
        newRow = Math.min(ROWS - 1, row + 1);
        break;
      case 'ArrowLeft':
        newCol = Math.max(0, col - 1);
        break;
      case 'ArrowRight':
        newCol = Math.min(COLS - 1, col + 1);
        break;
      case 'Enter':
        if (formulaBarValue !== (data[row][col].formula || data[row][col].value || '')) {
          handleFormulaBarSubmit();
        }
        newRow = Math.min(ROWS - 1, row + 1);
        break;
      case 'Tab':
        e.preventDefault();
        newCol = Math.min(COLS - 1, col + 1);
        break;
      case 'Delete':
        updateCell(row, col, '');
        break;
      default:
        if (e.key.length === 1) {
          setEditingCell({ row, col });
          setTimeout(() => {
            if (inputRef.current) {
              inputRef.current.value = e.key;
              inputRef.current.focus();
            }
          }, 0);
        }
        return;
    }
    
    setSelectedCell({ row: newRow, col: newCol });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const key = fileKey || `spreadsheet_file_${Date.now()}`;
      localStorage.setItem(key, JSON.stringify(data));
      localStorage.setItem(key + '_name', fileName);
      setMessage('Saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (e) {
      setMessage('Error saving file.');
      console.error('Save error:', e);
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  const formatCell = (type) => {
    const { row, col } = selectedCell;
    setData(prevData => {
      const newData = prevData.map(r => [...r.map(c => ({ ...c }))]);
      const cell = newData[row][col];
      
      switch (type) {
        case 'bold':
          cell.style.fontWeight = cell.style.fontWeight === 'bold' ? 'normal' : 'bold';
          break;
        case 'italic':
          cell.style.fontStyle = cell.style.fontStyle === 'italic' ? 'normal' : 'italic';
          break;
        case 'center':
          cell.style.textAlign = cell.style.textAlign === 'center' ? 'left' : 'center';
          break;
      }
      
      return newData;
    });
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell, editingCell, formulaBarValue, data]);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: '#f8f9fa'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '2px solid #dee2e6',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        flexWrap: 'wrap'
      }}>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          style={{
            fontSize: '18px',
            padding: '8px 12px',
            border: '2px solid #ddd',
            borderRadius: '5px',
            minWidth: '300px',
            outline: 'none'
          }}
          placeholder="Spreadsheet Name"
        />
        
        <button
          onClick={handleSave}
          disabled={saving}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: saving ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {saving ? '💾 Saving...' : '💾 Save'}
        </button>
        
        <button
          onClick={onBack}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          ← Back to Dashboard
        </button>
        
        {message && (
          <div style={{
            padding: '5px 10px',
            backgroundColor: message.includes('Error') ? '#ffebee' : '#e8f5e8',
            color: message.includes('Error') ? '#d32f2f' : '#2e7d32',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {message}
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #dee2e6',
        padding: '8px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <button onClick={() => formatCell('bold')} style={toolbarButtonStyle}>
          <strong>B</strong>
        </button>
        <button onClick={() => formatCell('italic')} style={toolbarButtonStyle}>
          <em>I</em>
        </button>
        <button onClick={() => formatCell('center')} style={toolbarButtonStyle}>
          ⌐⌐
        </button>
        <div style={{ marginLeft: '20px', fontSize: '14px', color: '#666' }}>
          Selected: {getCellId(selectedCell.row, selectedCell.col)}
        </div>
      </div>

      {/* Formula Bar */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #dee2e6',
        padding: '8px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <div style={{ minWidth: '60px', fontSize: '14px', fontWeight: '500' }}>
          {getCellId(selectedCell.row, selectedCell.col)}
        </div>
        <input
          type="text"
          value={formulaBarValue}
          onChange={handleFormulaBarChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleFormulaBarSubmit();
            }
          }}
          style={{
            flex: 1,
            padding: '6px 10px',
            border: '1px solid #ddd',
            borderRadius: '3px',
            fontSize: '14px',
            fontFamily: 'monospace'
          }}
          placeholder="Enter value or formula (start with =)"
        />
      </div>

      {/* Spreadsheet */}
      <div style={{ 
        flex: 1, 
        overflow: 'auto',
        backgroundColor: 'white'
      }}>
        <table 
          ref={tableRef}
          style={{ 
            borderCollapse: 'collapse',
            fontSize: '13px',
            width: 'max-content'
          }}
        >
          {/* Header row with column labels */}
          <thead>
            <tr>
              <th style={headerCellStyle}></th>
              {Array.from({ length: COLS }, (_, i) => (
                <th key={i} style={headerCellStyle}>
                  {getColumnLabel(i)}
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody>
            {Array.from({ length: ROWS }, (_, rowIndex) => (
              <tr key={rowIndex}>
                {/* Row number */}
                <td style={headerCellStyle}>{rowIndex + 1}</td>
                
                {/* Data cells */}
                {Array.from({ length: COLS }, (_, colIndex) => {
                  const cell = data[rowIndex][colIndex];
                  const isSelected = selectedCell.row === rowIndex && selectedCell.col === colIndex;
                  const isEditing = editingCell?.row === rowIndex && editingCell?.col === colIndex;
                  
                  return (
                    <td
                      key={colIndex}
                      style={{
                        ...cellStyle,
                        ...cell.style,
                        backgroundColor: isSelected ? '#e3f2fd' : 'white',
                        border: isSelected ? '2px solid #2196f3' : '1px solid #ddd'
                      }}
                      onClick={() => handleCellClick(rowIndex, colIndex)}
                      onDoubleClick={() => handleCellDoubleClick(rowIndex, colIndex)}
                    >
                      {isEditing ? (
                        <input
                          ref={inputRef}
                          type="text"
                          defaultValue={cell.formula || cell.value || ''}
                          style={{
                            width: '100%',
                            height: '100%',
                            border: 'none',
                            outline: 'none',
                            padding: '2px 4px',
                            backgroundColor: 'transparent',
                            fontFamily: 'inherit',
                            fontSize: 'inherit'
                          }}
                          onBlur={() => {
                            const value = inputRef.current?.value || '';
                            updateCell(rowIndex, colIndex, value, value.startsWith('='));
                            setEditingCell(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const value = e.target.value;
                              updateCell(rowIndex, colIndex, value, value.startsWith('='));
                              setEditingCell(null);
                              setSelectedCell({ 
                                row: Math.min(ROWS - 1, rowIndex + 1), 
                                col: colIndex 
                              });
                            } else if (e.key === 'Escape') {
                              setEditingCell(null);
                            }
                          }}
                        />
                      ) : (
                        <span>{cell.value}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const toolbarButtonStyle = {
  padding: '4px 8px',
  border: '1px solid #ddd',
  backgroundColor: 'white',
  cursor: 'pointer',
  borderRadius: '3px',
  fontSize: '12px',
  minWidth: '30px'
};

const headerCellStyle = {
  backgroundColor: '#f8f9fa',
  border: '1px solid #ddd',
  padding: '4px 8px',
  fontSize: '12px',
  fontWeight: 'bold',
  textAlign: 'center',
  minWidth: '30px',
  color: '#495057'
};

const cellStyle = {
  border: '1px solid #ddd',
  padding: '2px 4px',
  minWidth: '80px',
  height: '22px',
  verticalAlign: 'middle',
  cursor: 'cell',
  position: 'relative'
};