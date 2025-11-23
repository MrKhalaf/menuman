import React, { useState } from 'react';
import { Upload, Link, Key } from 'lucide-react';

export default function InputView({ onProcess, isLoading, initialFile }) {
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [file, setFile] = useState(initialFile || null);
    const [dragActive, setDragActive] = useState(false);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (file && apiKey) {
            localStorage.setItem('gemini_api_key', apiKey);
            onProcess(file, apiKey);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Menu Generator</h1>
                    <p className="text-gray-500">Transform your menu photos into professional designs</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* API Key Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gemini API Key</label>
                        <div className="relative">
                            <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                placeholder="Enter your Google Gemini API Key"
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                required
                            />
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                            Your key is stored locally in your browser.
                        </p>
                    </div>

                    {/* File Upload Area */}
                    <div
                        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                            }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />

                        {file ? (
                            <div className="space-y-2">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                                    <Upload className="h-8 w-8" />
                                </div>
                                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                                <button
                                    type="button"
                                    onClick={() => setFile(null)}
                                    className="text-xs text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <label htmlFor="file-upload" className="cursor-pointer block">
                                <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Upload className="h-8 w-8" />
                                </div>
                                <p className="text-sm text-gray-600 mb-1">
                                    <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
                            </label>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={!file || !apiKey || isLoading}
                        className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-all ${!file || !apiKey || isLoading
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
                            }`}
                    >
                        {isLoading ? 'Processing...' : 'Generate Menu'}
                    </button>
                </form>
            </div>
        </div>
    );
}
