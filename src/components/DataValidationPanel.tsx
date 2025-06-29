import React, { useState } from 'react';
import { X, AlertCircle, List, Calendar, Hash } from 'lucide-react';

interface DataValidationPanelProps {
  selectedCell: string;
  onClose: () => void;
}

const DataValidationPanel: React.FC<DataValidationPanelProps> = ({ selectedCell, onClose }) => {
  const [validationType, setValidationType] = useState<'list' | 'number' | 'date' | 'custom'>('list');
  const [listValues, setListValues] = useState('Option 1\nOption 2\nOption 3');
  const [numberMin, setNumberMin] = useState('');
  const [numberMax, setNumberMax] = useState('');
  const [customFormula, setCustomFormula] = useState('');

  const validationTypes = [
    { id: 'list', label: 'List from range', icon: List, description: 'Create dropdown with predefined values' },
    { id: 'number', label: 'Number', icon: Hash, description: 'Validate numeric input with ranges' },
    { id: 'date', label: 'Date', icon: Calendar, description: 'Ensure date format and ranges' },
    { id: 'custom', label: 'Custom formula', icon: AlertCircle, description: 'Advanced validation rules' }
  ];

  return (
    <div className="bg-white h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Data Validation</h3>
          <p className="text-sm text-gray-500">Cell: {selectedCell}</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Validation Type</label>
          <div className="space-y-2">
            {validationTypes.map((type) => {
              const Icon = type.icon;
              return (
                <label key={type.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="validationType"
                    value={type.id}
                    checked={validationType === type.id}
                    onChange={(e) => setValidationType(e.target.value as any)}
                    className="mt-1 text-blue-600 focus:ring-blue-500"
                  />
                  <Icon className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">{type.label}</div>
                    <div className="text-sm text-gray-500">{type.description}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">Configuration</label>
          
          {validationType === 'list' && (
            <div>
              <label className="block text-sm text-gray-600 mb-2">List items (one per line)</label>
              <textarea
                value={listValues}
                onChange={(e) => setListValues(e.target.value)}
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Enter list values..."
              />
            </div>
          )}

          {validationType === 'number' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Minimum</label>
                <input
                  type="number"
                  value={numberMin}
                  onChange={(e) => setNumberMin(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Min value"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Maximum</label>
                <input
                  type="number"
                  value={numberMax}
                  onChange={(e) => setNumberMax(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Max value"
                />
              </div>
            </div>
          )}

          {validationType === 'date' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-700">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Date Validation</span>
              </div>
              <p className="text-sm text-blue-600 mt-1">
                Automatically validates date format (YYYY-MM-DD) and ensures valid dates.
              </p>
            </div>
          )}

          {validationType === 'custom' && (
            <div>
              <label className="block text-sm text-gray-600 mb-2">Custom Formula</label>
              <input
                type="text"
                value={customFormula}
                onChange={(e) => setCustomFormula(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="=LEN(A1)>5"
              />
              <p className="text-xs text-gray-500 mt-1">
                Enter a formula that returns TRUE for valid values
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="showWarning"
              className="text-blue-600 focus:ring-blue-500 rounded"
            />
            <label htmlFor="showWarning" className="ml-2 text-sm text-gray-700">
              Show warning on invalid data
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="rejectInvalid"
              className="text-blue-600 focus:ring-blue-500 rounded"
            />
            <label htmlFor="rejectInvalid" className="ml-2 text-sm text-gray-700">
              Reject invalid data
            </label>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 space-y-3">
        <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
          Apply Validation
        </button>
        <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
          Remove Validation
        </button>
      </div>
    </div>
  );
};

export default DataValidationPanel;