import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const ExportTools = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleExport = async (format) => {
    setIsExporting(true);
    // TODO: Connect to the backend API when ready.
    // try {
    //   const response = await fetch('/api/reports/export', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ format })
    //   });
    //   const blob = await response.blob();
    //   const url = window.URL.createObjectURL(blob);
    //   const a = document.createElement('a');
    //   a.href = url;
    //   a.download = `report.${format}`;
    //   a.click();
    //   window.URL.revokeObjectURL(url);
    // } catch (error) {
    //   console.error("Error exporting report:", error);
    // } finally {
    //   setIsExporting(false);
    //   setShowDropdown(false);
    // }
    
    // Simulating export for now
    setTimeout(() => {
      setIsExporting(false);
      setShowDropdown(false);
    }, 2000);
  };

  const DownloadIcon = Icons?.Download || Icons.HelpCircle;
  const FileSpreadsheetIcon = Icons?.FileSpreadsheet || Icons.HelpCircle;
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const FileJsonIcon = Icons?.Code || Icons.HelpCircle;
  const PrinterIcon = Icons?.Printer || Icons.HelpCircle;
  const ChevronDownIcon = Icons?.ChevronDown || Icons.HelpCircle;

  const exportOptions = [
    { label: 'Export as PDF', icon: FileTextIcon, format: 'pdf', color: 'text-red-600' },
    { label: 'Export as Excel', icon: FileSpreadsheetIcon, format: 'xlsx', color: 'text-green-600' },
    { label: 'Export as CSV', icon: FileTextIcon, format: 'csv', color: 'text-blue-600' },
    { label: 'Export as JSON', icon: FileJsonIcon, format: 'json', color: 'text-purple-600' }
  ];

  return (
    <div className="relative">
      <div className="flex space-x-3">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          disabled={isExporting}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md flex items-center space-x-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Exporting...</span>
            </>
          ) : (
            <>
              {DownloadIcon && <DownloadIcon size={16} />}
              <span>Export</span>
              {ChevronDownIcon && <ChevronDownIcon size={16} />}
            </>
          )}
        </button>
        
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
          {PrinterIcon && <PrinterIcon size={16} />}
          <span>Print</span>
        </button>
      </div>

      {showDropdown && !isExporting && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-10">
          {exportOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => handleExport(option.format)}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors flex items-center space-x-3"
            >
              {option.icon && <option.icon size={16} className={option.color} />}
              <span className="text-gray-900">{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExportTools;