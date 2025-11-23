import React, { useState } from 'react';
import InputView from './components/InputView';
import LoadingView from './components/LoadingView';
import PreviewView from './components/PreviewView';
import LandingPage from './components/LandingPage';
import { extractMenuFromImage } from './services/gemini';

function App() {
    const [view, setView] = useState('landing'); // landing, input, loading, preview
    const [menuData, setMenuData] = useState(null);
    const [error, setError] = useState(null);
    const [initialFile, setInitialFile] = useState(null);

    const handleProcess = async (file, apiKey) => {
        setView('loading');
        setError(null);

        try {
            const data = await extractMenuFromImage(file, apiKey);
            setMenuData(data);
            setView('preview');
        } catch (err) {
            console.error(err);
            setError(err.message || "Failed to extract menu data. Please try again.");
            setView('input');
        }
    };

    const handleStart = (file = null) => {
        if (file) setInitialFile(file);
        setView('input');
    };

    return (
        <div className="antialiased text-gray-900">
            {error && (
                <div className="fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded z-50 shadow-lg">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                    <button onClick={() => setError(null)} className="absolute top-0 bottom-0 right-0 px-4 py-3">
                        <span className="text-xl">&times;</span>
                    </button>
                </div>
            )}

            {view === 'landing' && (
                <LandingPage onStart={handleStart} />
            )}

            {view === 'input' && (
                <InputView onProcess={handleProcess} isLoading={false} initialFile={initialFile} />
            )}

            {view === 'loading' && (
                <LoadingView />
            )}

            {view === 'preview' && (
                <PreviewView data={menuData} onBack={() => setView('input')} />
            )}
        </div>
    );
}

export default App;
