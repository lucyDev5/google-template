import React, { useState } from 'react';
import { FileSpreadsheet, Plus, Download, Upload, Settings, BarChart3 } from 'lucide-react';
import Spreadsheet from './components/Spreadsheet';
import TemplateGallery from './components/TemplateGallery';
import Header from './components/Header';

function App() {
  const [activeView, setActiveView] = useState<'spreadsheet' | 'templates'>('spreadsheet');
  const [activeSheet, setActiveSheet] = useState(0);
  const [sheets, setSheets] = useState([
    { id: 1, name: 'Data Sheet', data: {} },
    { id: 2, name: 'Analysis', data: {} },
    { id: 3, name: 'Summary', data: {} }
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeView={activeView} onViewChange={setActiveView} />
      
      <main className="pt-20">
        {activeView === 'spreadsheet' ? (
          <div className="h-screen flex flex-col">
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <FileSpreadsheet className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <span className="text-lg font-semibold text-gray-900">Template Builder</span>
                      <div className="text-sm text-gray-600">Professional Edition</div>
                    </div>
                  </div>
                  <div className="h-6 w-px bg-gray-300" />
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200">
                      <Upload className="w-4 h-4" />
                      <span className="font-medium">Import</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 text-sm bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors border border-green-200">
                      <Download className="w-4 h-4" />
                      <span className="font-medium">Export</span>
                    </button>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <BarChart3 className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">U</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <Spreadsheet activeSheet={activeSheet} sheets={sheets} />
              
              <div className="bg-white border-t border-gray-200 px-6 py-3">
                <div className="flex items-center space-x-2">
                  {sheets.map((sheet, index) => (
                    <button
                      key={sheet.id}
                      onClick={() => setActiveSheet(index)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                        activeSheet === index
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {sheet.name}
                    </button>
                  ))}
                  <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors ml-3">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <TemplateGallery />
        )}
      </main>
    </div>
  );
}

export default App;