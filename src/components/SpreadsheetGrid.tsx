import React, { useState, useRef, useEffect } from 'react';

interface SpreadsheetGridProps {
  data: Record<string, any>;
  selectedCell: string;
  onCellSelect: (cellId: string) => void;
  onCellChange: (cellId: string, value: any) => void;
}

const SpreadsheetGrid: React.FC<SpreadsheetGridProps> = ({
  data,
  selectedCell,
  onCellSelect,
  onCellChange
}) => {
  const [editingCell, setEditingCell] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const rows = 20;
  const cols = 10;

  const getColumnLetter = (index: number): string => {
    return String.fromCharCode(65 + index);
  };

  const getCellId = (row: number, col: number): string => {
    return `${getColumnLetter(col)}${row + 1}`;
  };

  const evaluateFormula = (formula: string): string => {
    if (!formula.startsWith('=')) return formula;
    
    try {
      // Simple formula evaluation for demo
      let expression = formula.substring(1);
      
      // Handle SUM function
      if (expression.includes('SUM(')) {
        const sumMatch = expression.match(/SUM\(([A-Z]\d+):([A-Z]\d+)\)/);
        if (sumMatch) {
          const [, startCell, endCell] = sumMatch;
          const startCol = startCell.charCodeAt(0) - 65;
          const startRow = parseInt(startCell.substring(1)) - 1;
          const endCol = endCell.charCodeAt(0) - 65;
          const endRow = parseInt(endCell.substring(1)) - 1;
          
          let sum = 0;
          for (let row = startRow; row <= endRow; row++) {
            for (let col = startCol; col <= endCol; col++) {
              const cellId = getCellId(row, col);
              const value = data[cellId];
              if (typeof value === 'number') sum += value;
              else if (typeof value === 'string' && value.startsWith('=')) {
                const evaluated = evaluateFormula(value);
                const num = parseFloat(evaluated);
                if (!isNaN(num)) sum += num;
              }
            }
          }
          return sum.toFixed(2);
        }
      }
      
      // Handle cell references
      expression = expression.replace(/([A-Z]\d+)/g, (match) => {
        const cellValue = data[match];
        if (typeof cellValue === 'number') return cellValue.toString();
        if (typeof cellValue === 'string' && cellValue.startsWith('=')) {
          return evaluateFormula(cellValue);
        }
        return '0';
      });
      
      // Evaluate simple arithmetic
      const result = Function(`"use strict"; return (${expression})`)();
      return typeof result === 'number' ? result.toFixed(2) : result.toString();
    } catch {
      return '#ERROR';
    }
  };

  const handleCellClick = (cellId: string) => {
    onCellSelect(cellId);
  };

  const handleCellDoubleClick = (cellId: string) => {
    setEditingCell(cellId);
    setEditValue(data[cellId]?.toString() || '');
  };

  const handleEditKeyDown = (e: React.KeyboardEvent, cellId: string) => {
    if (e.key === 'Enter') {
      onCellChange(cellId, editValue);
      setEditingCell(null);
    } else if (e.key === 'Escape') {
      setEditingCell(null);
    }
  };

  const handleEditBlur = (cellId: string) => {
    onCellChange(cellId, editValue);
    setEditingCell(null);
  };

  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingCell]);

  const getCellDisplay = (cellId: string): string => {
    const value = data[cellId];
    if (value === undefined || value === null) return '';
    if (typeof value === 'string' && value.startsWith('=')) {
      return evaluateFormula(value);
    }
    return value.toString();
  };

  const isCellFormula = (cellId: string): boolean => {
    const value = data[cellId];
    return typeof value === 'string' && value.startsWith('=');
  };

  const isHeaderCell = (row: number): boolean => {
    return row === 0;
  };

  return (
    <div className="overflow-auto h-full border border-gray-200">
      <div className="inline-block min-w-full">
        <table className="border-collapse w-full">
          <thead>
            <tr>
              <th className="w-12 h-10 bg-gray-100 border border-gray-300 text-xs font-semibold text-gray-700 sticky left-0 z-10"></th>
              {Array.from({ length: cols }, (_, col) => (
                <th key={col} className="w-32 h-10 bg-gray-100 border border-gray-300 text-xs font-semibold text-gray-700">
                  {getColumnLetter(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, row) => (
              <tr key={row}>
                <td className="w-12 h-10 bg-gray-100 border border-gray-300 text-xs font-semibold text-gray-700 text-center sticky left-0 z-10">
                  {row + 1}
                </td>
                {Array.from({ length: cols }, (_, col) => {
                  const cellId = getCellId(row, col);
                  const isSelected = selectedCell === cellId;
                  const isEditing = editingCell === cellId;
                  const isFormula = isCellFormula(cellId);
                  const isHeader = isHeaderCell(row);
                  
                  return (
                    <td
                      key={cellId}
                      className={`w-32 h-10 border border-gray-300 relative cursor-cell ${
                        isSelected 
                          ? 'bg-blue-100 border-blue-500 border-2 z-20' 
                          : isHeader
                          ? 'bg-gray-50 hover:bg-gray-100'
                          : isFormula 
                          ? 'bg-green-50 hover:bg-green-100' 
                          : 'bg-white hover:bg-gray-50'
                      }`}
                      onClick={() => handleCellClick(cellId)}
                      onDoubleClick={() => handleCellDoubleClick(cellId)}
                    >
                      {isEditing ? (
                        <input
                          ref={inputRef}
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={(e) => handleEditKeyDown(e, cellId)}
                          onBlur={() => handleEditBlur(cellId)}
                          className="w-full h-full px-2 text-sm border-none outline-none bg-white"
                        />
                      ) : (
                        <div className={`px-2 py-2 text-sm text-left overflow-hidden whitespace-nowrap ${
                          isHeader ? 'font-semibold text-gray-900' : 'text-gray-700'
                        }`}>
                          {getCellDisplay(cellId)}
                        </div>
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
};

export default SpreadsheetGrid;