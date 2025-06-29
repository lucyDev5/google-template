import React, { useState, useCallback } from 'react';
import { FunctionSquare as Function, Eye, Lock, Palette, TrendingUp, Settings } from 'lucide-react';
import SpreadsheetGrid from './SpreadsheetGrid';
import FormulaBar from './FormulaBar';
import DataValidationPanel from './DataValidationPanel';

interface Sheet {
  id: number;
  name: string;
  data: Record<string, any>;
}

interface SpreadsheetProps {
  activeSheet: number;
  sheets: Sheet[];
}

const Spreadsheet: React.FC<SpreadsheetProps> = ({ activeSheet, sheets }) => {
  const [selectedCell, setSelectedCell] = useState<string>('A1');
  const [cellData, setCellData] = useState<Record<string, any>>({
    'A1': 'Product Name',
    'B1': 'Quantity',
    'C1': 'Price',
    'D1': 'Total',
    'A2': 'Widget A',
    'B2': 10,
    'C2': 25.99,
    'D2': '=B2*C2',
    'A3': 'Widget B',
    'B3': 5,
    'C3': 45.50,
    'D3': '=B3*C3',
    'A4': 'Widget C',
    'B4': 8,
    'C4': 12.75,
    'D4': '=B4*C4',
    'A6': 'Total Revenue',
    'B6': '=SUM(D2:D4)'
  });
  const [showValidation, setShowValidation] = useState(false);

  const handleCellChange = useCallback((cellId: string, value: any) => {
    setCellData(prev => ({
      ...prev,
      [cellId]: value
    }));
  }, []);

  const currentCellValue = cellData[selectedCell] || '';

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Toolbar */}
      <div className="border-b border-gray-200 px-6 py-4 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200">
                <Function className="w-4 h-4" />
                <span className="font-medium">Functions</span>
              </button>
              <button 
                onClick={() => setShowValidation(!showValidation)}
                className={`flex items-center space-x-2 px-4 py-2 text-sm rounded-lg transition-colors border ${
                  showValidation 
                    ? 'bg-purple-50 text-purple-700 border-purple-200' 
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span className="font-medium">Data Validation</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200">
                <Palette className="w-4 h-4" />
                <span className="font-medium">Format</span>
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-2">
                <span className="font-medium">Sheet:</span>
                <span className="text-gray-900">{sheets[activeSheet]?.name}</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <span className="font-medium">Cell:</span>
                <span className="text-gray-900 font-mono">{selectedCell}</span>
              </div>
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg border border-green-200">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Analytics</span>
            </button>
          </div>
        </div>
      </div>

      {/* Formula Bar */}
      <FormulaBar 
        selectedCell={selectedCell}
        value={currentCellValue}
        onChange={(value) => handleCellChange(selectedCell, value)}
      />

      <div className="flex-1 flex">
        {/* Main Grid */}
        <div className="flex-1 bg-white">
          <SpreadsheetGrid
            data={cellData}
            selectedCell={selectedCell}
            onCellSelect={setSelectedCell}
            onCellChange={handleCellChange}
          />
        </div>

        {/* Data Validation Panel */}
        {showValidation && (
          <div className="w-80 border-l border-gray-200 bg-white">
            <DataValidationPanel
              selectedCell={selectedCell}
              onClose={() => setShowValidation(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Spreadsheet;