import React, { useState } from 'react';
import { Calculator, Check, X, Zap } from 'lucide-react';

interface FormulaBarProps {
  selectedCell: string;
  value: any;
  onChange: (value: string) => void;
}

const FormulaBar: React.FC<FormulaBarProps> = ({ selectedCell, value, onChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const handleStartEdit = () => {
    setIsEditing(true);
    setEditValue(value?.toString() || '');
  };

  const handleSave = () => {
    onChange(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className="border-b border-gray-200 bg-white px-6 py-3">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Calculator className="w-4 h-4 text-white" />
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded border min-w-[3rem] text-center">
              {selectedCell}
            </span>
          </div>
        </div>
        
        <div className="flex-1 flex items-center space-x-3">
          {isEditing ? (
            <>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter value or formula (start with =)"
                  autoFocus
                />
                {editValue.startsWith('=') && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Zap className="w-4 h-4 text-green-500" />
                  </div>
                )}
              </div>
              <button
                onClick={handleSave}
                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-200"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={handleCancel}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div
              onClick={handleStartEdit}
              className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg cursor-text hover:border-gray-400 transition-colors min-h-[36px] flex items-center"
            >
              {value ? (
                <div className="flex items-center space-x-2 w-full">
                  <span className={`flex-1 ${typeof value === 'string' && value.startsWith('=') ? 'text-green-700 font-mono font-medium' : 'text-gray-900'}`}>
                    {value.toString()}
                  </span>
                  {typeof value === 'string' && value.startsWith('=') && (
                    <Zap className="w-4 h-4 text-green-500" />
                  )}
                </div>
              ) : (
                <span className="text-gray-500">Click to edit or enter formula</span>
              )}
            </div>
          )}
        </div>
        
        <div className="text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
          <div className="space-y-1">
            <div>Functions: SUM(), AVERAGE(), COUNT()</div>
            <div>Start formulas with = (e.g., =SUM(A1:A5))</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormulaBar;