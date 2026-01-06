
import React, { useState } from 'react';
import { convertSchemaToJSON, generateSampleData } from './services/geminiService';
import { SchemaResult } from './types';
import TreeView from './components/TreeView';

const SEO_TEMPLATES = [
  {
    name: "Organization",
    icon: "fa-building",
    content: "Company: Acme Corp\nWebsite: https://acme.com\nLogo: https://acme.com/logo.png\nSocial: Twitter, LinkedIn, Facebook\nContact: support@acme.com"
  },
  {
    name: "Article",
    icon: "fa-newspaper",
    content: "Title: 10 Best SEO Tips for 2024\nAuthor: Jane Doe\nDate: 2024-05-20\nPublisher: Tech Daily\nDescription: A comprehensive guide on modern SEO strategies."
  },
  {
    name: "Product",
    icon: "fa-shopping-cart",
    content: "Product Name: UltraHD Projector\nBrand: OptiView\nPrice: $499.00\nCurrency: USD\nAvailability: In Stock\nRating: 4.8/5 based on 120 reviews"
  },
  {
    name: "Local Business",
    icon: "fa-map-marker-alt",
    content: "Name: Joe's Pizza\nAddress: 123 Main St, New York, NY\nPhone: (212) 555-0199\nOpening Hours: Mo-Su 10:00-22:00\nCuisine: Italian"
  }
];

const DEFAULT_SCHEMA = SEO_TEMPLATES[1].content;

const App: React.FC = () => {
  const [schema, setSchema] = useState<string>(DEFAULT_SCHEMA);
  const [result, setResult] = useState<SchemaResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'visual' | 'code'>('visual');

  const handleConvert = async () => {
    if (!schema.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await convertSchemaToJSON(schema);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to convert. Ensure the input contains data description.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSample = async () => {
    if (!result) return;
    setLoading(true);
    try {
      const samples = await generateSampleData(result.json);
      setResult({
        ...result,
        json: samples
      });
    } catch (err: any) {
      setError("Failed to generate rich SEO data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-lg shadow-lg shadow-emerald-900/20">
            <i className="fas fa-search-dollar text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
              SEO Schema Master
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Powered by Gemini 3 Pro</p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          {result && (
            <button
              onClick={handleGenerateSample}
              disabled={loading}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 rounded-lg text-sm font-medium transition flex items-center gap-2 disabled:opacity-50"
            >
              <i className="fas fa-sparkles"></i>
              Enrich Data
            </button>
          )}
          <div className="h-6 w-[1px] bg-slate-700 mx-2"></div>
          <a href="https://schema.org" target="_blank" className="text-slate-400 hover:text-white text-xs flex items-center gap-2">
            <i className="fas fa-external-link-alt"></i> Schema.org
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden p-6 gap-6">
        
        {/* Left Side: Input & Templates */}
        <div className="w-1/3 flex flex-col gap-4">
          {/* Quick Templates */}
          <div className="grid grid-cols-2 gap-2 shrink-0">
            {SEO_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.name}
                onClick={() => setSchema(tmpl.content)}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-700/50 transition group"
              >
                <i className={`fas ${tmpl.icon} text-slate-500 group-hover:text-emerald-400 transition`}></i>
                <span className="text-xs font-semibold text-slate-400 group-hover:text-white transition">{tmpl.name}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col flex-1 bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
            <div className="px-4 py-3 bg-slate-900/50 border-b border-slate-700 flex justify-between items-center">
              <span className="text-sm font-semibold text-slate-300">Data Source</span>
              <span className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded uppercase">Input</span>
            </div>
            <textarea
              className="flex-1 w-full bg-transparent p-4 font-mono text-sm text-emerald-300 focus:outline-none resize-none"
              value={schema}
              onChange={(e) => setSchema(e.target.value)}
              placeholder="Paste data description or partial schema..."
            />
            <div className="p-4 bg-slate-900/50 border-t border-slate-700">
              <button
                onClick={handleConvert}
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white font-semibold rounded-xl transition shadow-lg shadow-emerald-500/20 flex justify-center items-center gap-2"
              >
                {loading ? (
                  <i className="fas fa-circle-notch animate-spin"></i>
                ) : (
                  <i className="fas fa-magic"></i>
                )}
                Generate JSON-LD
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-400 text-sm flex items-start gap-3">
              <i className="fas fa-exclamation-triangle mt-1 text-red-500"></i>
              <p>{error}</p>
            </div>
          )}
        </div>

        {/* Right Side: Output */}
        <div className="w-2/3 flex flex-col bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
          <div className="px-6 py-3 bg-slate-900/50 border-b border-slate-700 flex justify-between items-center">
             <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab('visual')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${activeTab === 'visual' ? 'bg-slate-700 text-emerald-400 shadow-inner' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  <i className="fas fa-project-diagram mr-2"></i>Map View
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${activeTab === 'code' ? 'bg-slate-700 text-emerald-400 shadow-inner' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  <i className="fas fa-brackets-curly mr-2"></i>JSON-LD
                </button>
             </div>
             {result && (
               <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                 SEO Type: {result.metadata.schemaType}
               </div>
             )}
          </div>

          <div className="flex-1 relative overflow-hidden">
            {!result && !loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 gap-4">
                <div className="relative">
                  <i className="fas fa-google text-6xl opacity-10"></i>
                  <i className="fas fa-code absolute bottom-0 right-0 text-3xl opacity-20"></i>
                </div>
                <p className="text-lg text-slate-500 font-medium">Select a template or paste text to generate SEO Schema</p>
                <p className="text-xs text-slate-600 max-w-xs text-center uppercase tracking-tight">Convert raw content into valid Schema.org JSON-LD structured data for Google Rich Results</p>
              </div>
            )}

            {loading && (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 z-20 gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    <i className="fas fa-robot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-400"></i>
                  </div>
                  <div className="text-center">
                    <p className="text-emerald-400 animate-pulse font-medium">Gemini is structuring SEO metadata...</p>
                    <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest">Applying schema.org best practices</p>
                  </div>
               </div>
            )}

            {result && (
              <div className="h-full w-full">
                {activeTab === 'visual' ? (
                  <TreeView data={result.json} />
                ) : (
                  <div className="h-full w-full p-6 overflow-auto bg-slate-900 font-mono text-xs text-emerald-400 leading-relaxed whitespace-pre scrollbar-thin scrollbar-thumb-slate-700">
                    {JSON.stringify(result.json, null, 2)}
                  </div>
                )}
              </div>
            )}
          </div>

          {result && (
            <div className="px-6 py-4 bg-slate-900/50 border-t border-slate-700 flex flex-col gap-3">
               <div className="flex justify-between items-center">
                  <div className="text-xs text-emerald-500/80 font-medium flex items-center gap-2">
                    <i className="fas fa-info-circle"></i>
                    {result.description}
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(JSON.stringify(result.json, null, 2));
                      alert("JSON-LD copied!");
                    }}
                    className="px-4 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs transition flex items-center gap-2"
                  >
                   <i className="fas fa-copy"></i> Copy Script
                 </button>
               </div>
               <div className="flex gap-4 border-t border-slate-800 pt-3">
                  <div className="text-[10px] text-slate-500 uppercase">Nodes: <span className="text-slate-300">{result.metadata.nodeCount}</span></div>
                  <div className="text-[10px] text-slate-500 uppercase">Nesting: <span className="text-slate-300">{result.metadata.depth}</span></div>
                  <div className="ml-auto text-[10px] text-emerald-600 uppercase font-bold">Valid JSON-LD</div>
               </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 border-t border-slate-700 px-6 py-3 text-center text-slate-500 text-[10px] uppercase tracking-widest shrink-0">
        Professional SEO Schema Generation Tool • Built for Developers and SEOs • &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
