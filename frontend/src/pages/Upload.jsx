// src/pages/Upload.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { transactionService } from '../services/api';

// File upload page with drag and drop functionality
const Upload = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file) => {
    // Validate file type
    const validTypes = ['application/pdf', 'text/csv', 'application/vnd.ms-excel'];
    if (!validTypes.includes(file.type)) {
      setUploadResult({
        success: false,
        message: 'Please select a PDF or CSV file'
      });
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setUploadResult({
        success: false,
        message: 'File size must be less than 10MB'
      });
      return;
    }

    setSelectedFile(file);
    setUploadResult(null);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setUploadProgress(0);
    setUploadResult(null);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const response = await transactionService.uploadFile(formData);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      setUploadResult({
        success: response.success,
        message: response.message || 'File uploaded successfully!'
      });

      // Clear file after successful upload
      setSelectedFile(null);

    } catch (error) {
      setUploadResult({
        success: false,
        message: error.response?.data?.message || 'Upload failed. Please try again.'
      });
    } finally {
      setUploading(false);
    }
  };

  const resetUpload = () => {
    setSelectedFile(null);
    setUploadResult(null);
    setUploadProgress(0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-navy-900 mb-4">Upload Statements</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload your bank statements in PDF or CSV format. We'll automatically extract 
            and categorize your transactions using AI.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {/* Drag & Drop Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200
                      ${isDragging 
                        ? 'border-teal-500 bg-teal-50' 
                        : 'border-gray-300 hover:border-teal-400 hover:bg-teal-50'
                      }
                      ${selectedFile ? 'border-teal-500 bg-teal-50' : ''}
            `}
          >
            {!selectedFile ? (
              <>
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center 
                              mx-auto mb-4">
                  <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" 
                       viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Drop your file here
                </h3>
                <p className="text-gray-600 mb-4">
                  or <span className="text-teal-600 font-medium">browse files</span>
                </p>
                <p className="text-sm text-gray-500">
                  Supports PDF and CSV files up to 10MB
                </p>
                
                <input
                  type="file"
                  accept=".pdf,.csv"
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block mt-4 bg-teal-500 text-white px-6 py-3 rounded-lg 
                           font-medium hover:bg-teal-600 transition-colors duration-200 
                           cursor-pointer"
                >
                  Choose File
                </label>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center 
                              mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" 
                       viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  File Selected
                </h3>
                <p className="text-gray-600 mb-2">{selectedFile.name}</p>
                <p className="text-sm text-gray-500 mb-4">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
                
                <button
                  onClick={resetUpload}
                  className="text-teal-600 hover:text-teal-700 font-medium"
                >
                  Choose different file
                </button>
              </>
            )}
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="mt-8 animate-fade-in">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Upload Result */}
          {uploadResult && (
            <div className={`mt-6 p-4 rounded-lg border animate-fade-in ${
              uploadResult.success 
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}>
              <div className="flex items-center">
                {uploadResult.success ? (
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {uploadResult.message}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-end">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg 
                       font-medium hover:bg-gray-50 transition-colors duration-200"
            >
              Back to Dashboard
            </button>
            
            <button
              onClick={handleUpload}
              disabled={!selectedFile || uploading}
              className="px-6 py-3 bg-teal-500 text-white rounded-lg font-medium 
                       hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors duration-200"
            >
              {uploading ? 'Uploading...' : 'Process File'}
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center 
                          mx-auto mb-4">
              <span className="text-teal-600 text-xl">🔍</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Extraction</h3>
            <p className="text-gray-600 text-sm">
              Advanced machine learning accurately extracts transaction details from your statements
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center 
                          mx-auto mb-4">
              <span className="text-sky-600 text-xl">📊</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Smart Categorization</h3>
            <p className="text-gray-600 text-sm">
              Transactions are automatically categorized for instant insights and analytics
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center 
                          mx-auto mb-4">
              <span className="text-blue-600 text-xl">🛡️</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Secure Processing</h3>
            <p className="text-gray-600 text-sm">
              Your financial data is encrypted and processed securely. We never store your files.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;