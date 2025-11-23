import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Star, Menu, X, Upload, Loader, FileText } from 'lucide-react';
import MinimalistTemplate from './MenuTemplates/MinimalistTemplate';
import ElegantTemplate from './MenuTemplates/ElegantTemplate';
import BoldTemplate from './MenuTemplates/BoldTemplate';
import RusticTemplate from './MenuTemplates/RusticTemplate';
import GridTemplate from './MenuTemplates/GridTemplate';

const DEMO_DATA = {
    restaurantName: "Lumière Bistro",
    categories: [
        {
            name: "Starters",
            items: [
                { name: "Truffle Arancini", price: "$14", description: "Crispy risotto balls with black truffle aioli", dietary: ["V"] },
                { name: "Wagyu Carpaccio", price: "$22", description: "Thinly sliced beef, parmesan, capers", dietary: ["GF"] }
            ]
        },
        {
            name: "Mains",
            items: [
                { name: "Pan-Seared Scallops", price: "$34", description: "Cauliflower purée, crispy pancetta, sage butter", dietary: ["GF"] },
                { name: "Wild Mushroom Risotto", price: "$28", description: "Arborio rice, porcini, parmesan crisp", dietary: ["V"] }
            ]
        }
    ]
};

const TEMPLATES = [
    { id: 'minimalist', component: MinimalistTemplate, name: 'Minimalist' },
    { id: 'elegant', component: ElegantTemplate, name: 'Elegant' },
    { id: 'bold', component: BoldTemplate, name: 'Bold' },
    { id: 'rustic', component: RusticTemplate, name: 'Rustic' },
    { id: 'grid', component: GridTemplate, name: 'Grid' },
];

export default function LandingPage({ onStart }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('idle'); // idle, loading, ready
    const [selectedFile, setSelectedFile] = useState(null);
    const [dragActive, setDragActive] = useState(false);

    const handleFileSelect = (file) => {
        if (!file) return;
        setSelectedFile(file);
        setUploadStatus('loading');

        // Simulate analysis delay
        setTimeout(() => {
            setUploadStatus('ready');
        }, 3000);
    };

    const onFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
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
            handleFileSelect(e.dataTransfer.files[0]);
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                M
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-900">MenuGenie</span>
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Features</a>
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Templates</a>
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
                            <button
                                onClick={() => onStart()}
                                className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
                            >
                                Get Started
                            </button>
                        </div>

                        <div className="md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600">
                                {isMobileMenuOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pb-28 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wide mb-6 border border-blue-100">
                            <Star className="w-3 h-3 mr-1 fill-blue-700" />
                            #1 AI Menu Generator
                        </div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 max-w-4xl mx-auto leading-[1.1]">
                            Create Beautiful Menus <br className="hidden sm:block" />
                            <span className="text-blue-600">in Minutes, Not Hours</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Upload a photo or URL of your current menu. Our AI instantly extracts the data and generates professional, print-ready designs.
                        </p>

                        <div className="max-w-xl mx-auto mb-16">
                            <AnimatePresence mode="wait">
                                {uploadStatus === 'idle' && (
                                    <motion.div
                                        key="idle"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-200 ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                            }`}
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                    >
                                        <input
                                            type="file"
                                            id="landing-file-upload"
                                            className="hidden"
                                            accept="image/*,application/pdf"
                                            onChange={onFileChange}
                                        />
                                        <label htmlFor="landing-file-upload" className="cursor-pointer flex flex-col items-center justify-center">
                                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                                <Upload className="w-8 h-8" />
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">Upload your menu</h3>
                                            <p className="text-sm text-gray-500 mb-4">Drag & drop or click to browse</p>
                                            <span className="text-xs text-gray-400">Supports PDF, JPG, PNG</span>
                                        </label>
                                    </motion.div>
                                )}

                                {uploadStatus === 'loading' && (
                                    <motion.div
                                        key="loading"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-white border border-gray-100 rounded-2xl p-8 shadow-xl flex flex-col items-center justify-center min-h-[200px]"
                                    >
                                        <div className="relative w-16 h-16 mb-4">
                                            <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                                            <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Analyzing Menu...</h3>
                                        <p className="text-sm text-gray-500">Our AI is reading your menu structure</p>
                                    </motion.div>
                                )}

                                {uploadStatus === 'ready' && (
                                    <motion.div
                                        key="ready"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white border border-green-100 rounded-2xl p-8 shadow-xl flex flex-col items-center justify-center min-h-[200px]"
                                    >
                                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                            <Check className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Menu Ready!</h3>
                                        <p className="text-sm text-gray-500 mb-6">We've extracted your menu data</p>

                                        <button
                                            onClick={() => onStart(selectedFile)}
                                            className="w-full px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25 flex items-center justify-center"
                                        >
                                            Get Your Menu
                                            <ArrowRight className="ml-2 h-5 w-5" />
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="flex items-center justify-center gap-8 text-sm text-gray-500 font-medium">
                            <div className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> No credit card required</div>
                            <div className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> 5+ Premium Templates</div>
                            <div className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> Instant PDF Export</div>
                        </div>
                    </motion.div>
                </div>

                {/* Scrolling Template Belt */}
                <div className="mt-24 relative w-full overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-20" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-20" />

                    <div className="mb-8 text-center">
                        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Trusted by 1,000+ Restaurants</p>
                    </div>

                    <motion.div
                        className="flex gap-8 px-8 py-8"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 60
                        }}
                        style={{ width: "fit-content" }}
                    >
                        {[...TEMPLATES, ...TEMPLATES, ...TEMPLATES].map((Template, idx) => (
                            <div
                                key={idx}
                                className="relative flex-shrink-0 w-[280px] h-[380px] bg-white rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300"
                            >
                                <div className="absolute inset-0 overflow-hidden pointer-events-none bg-gray-50">
                                    <div className="transform scale-[0.38] origin-top-left w-[263%] h-[263%]">
                                        <Template.component data={DEMO_DATA} />
                                    </div>
                                </div>
                                <div className="absolute inset-x-0 bottom-0 bg-white/90 backdrop-blur-sm border-t border-gray-100 p-4 flex justify-between items-center">
                                    <span className="text-gray-900 font-bold text-sm">{Template.name}</span>
                                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Free</span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
