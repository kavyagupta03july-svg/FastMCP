import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { CodeBlock } from './components/CodeBlock';
import { RealTimeDemo } from './components/RealTimeDemo';
import { Sidebar, DocSection } from './components/Sidebar';
import { Chatbot } from './components/Chatbot';
import { Blocks, Zap, Shield, Cpu, Github, BookOpen, Terminal, CheckCircle2 } from 'lucide-react';
import React from 'react';

export default function App() {
  const [view, setView] = useState<'landing' | 'docs'>('docs');
  const [activeDocSection, setActiveDocSection] = useState<DocSection>('welcome');
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('light');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  const handleOpenDocs = () => {
    setView('docs');
    setActiveDocSection('welcome');
  };

  const codeExample = `from fastmcp import FastMCP

# 1. Initialize the MCP server
mcp = FastMCP("DataService")

# 2. Turn any function into an LLM tool instantly
@mcp.tool()
def get_weather(city: str) -> str:
    """Get the current weather for a given city."""
    return f"Weather in {city} is sunny and 72°F."

if __name__ == "__main__":
    # 3. FastMCP handles schemas, IO, and the protocol
    mcp.run()`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans selection:bg-indigo-500/30 flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-slate-200 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer group" 
            onClick={() => setView('landing')}
          >
            <Zap className="text-indigo-400 fill-indigo-400 group-hover:text-indigo-300 group-hover:fill-indigo-300 transition-colors" size={24} />
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-slate-800 dark:hover:text-slate-200 transition-colors">FastMCP</span>
          </div>
          <div className="flex items-center space-x-6">
            <button 
              onClick={handleOpenDocs}
              className="hidden sm:block text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:text-white transition"
            >
              Documentation
            </button>
            <a href="https://github.com/kavyagupta03july-svg/FastMCP" target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-4 py-2 rounded-lg transition-all shadow-sm">
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex w-full max-w-7xl mx-auto">
        {view === 'docs' && (
          <Sidebar activeSection={activeDocSection} onSelectSection={setActiveDocSection} theme={theme} setTheme={setTheme} />
        )}

        <div className={`w-full ${view === 'docs' ? 'pl-8 py-8' : ''}`}>
          {view === 'landing' ? (
            <>
              {/* Hero Section */}
              <section className="pt-24 pb-20 px-6 relative overflow-hidden">
                 {/* Background glows */}
                 <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
                 <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

                 <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                       <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-full text-sm font-medium mb-6 border border-indigo-500/20 shadow-sm shadow-indigo-500/10">
                         <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                         </span>
                         <span>Model Context Protocol Standard</span>
                       </div>
                       
                       <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6 tracking-tight">
                         Connect Python to <br/>
                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">LLMs in seconds.</span>
                       </h1>
                       
                       <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
                         The definitive Python framework for building MCP tools. Just add a single decorator to any function, and we'll handle the JSON schemas, input validation, and server communication automatically.
                       </p>
                       
                       <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                          <button 
                            onClick={handleOpenDocs}
                            className="flex justify-center items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-slate-900 dark:text-white px-8 py-3.5 rounded-lg font-semibold transition-all shadow-lg shadow-indigo-600/20"
                          >
                            <Terminal size={20} />
                            <span>Get Started</span>
                          </button>
                          <div className="flex items-center space-x-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3.5 rounded-lg text-slate-700 dark:text-slate-300 font-mono text-sm shadow-inner">
                            <span className="text-slate-500 select-none">$</span>
                            <span>pip install fastmcp</span>
                          </div>
                       </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
                       <CodeBlock code={codeExample} />
                    </motion.div>
                 </div>
              </section>

              {/* Real-time Demo Section */}
              <section id="demo" className="py-24 px-6 bg-slate-50 dark:bg-slate-950 relative">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]"></div>
                 <div className="relative z-10">
                    <div className="text-center mb-16">
                       <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Live Tool Execution</h2>
                       <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                         See FastMCP's data capabilities in action. Below is a live interactive component that fetches and parses real-time financial data, demonstrating how easily LLMs can consume your endpoints without rate-limit errors.
                       </p>
                    </div>
                    
                    <div className="max-w-4xl mx-auto">
                       <RealTimeDemo />
                    </div>
                 </div>
              </section>

              {/* Features Section */}
              <section id="features" className="py-24 px-6 border-t border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900/20 relative">
                 <div>
                    <div className="mb-16 md:w-2/3">
                       <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Batteries Included</h2>
                       <p className="text-lg text-slate-600 dark:text-slate-400">
                         We handle the complex MCP protocol details so you can focus exclusively on building intelligent tool logic for your agents.
                       </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                       <FeatureCard
                         icon={<Blocks className="text-blue-400" size={28} />}
                         title="Zero Boilerplate"
                         desc="Add @mcp.tool() and you're done. We auto-generate JSON schemas and handle all bi-directional protocol communication effortlessly."
                       />
                       <FeatureCard
                         icon={<Shield className="text-emerald-400" size={28} />}
                         title="Type Safe by Default"
                         desc="Built on Pydantic. Inputs from the LLM are strictly validated and coerced before they ever reach your python functions."
                       />
                       <FeatureCard
                         icon={<Cpu className="text-purple-400" size={28} />}
                         title="Servers & Clients"
                         desc="Build resilient tool servers for LLMs, or build full clients to connect to existing MCP-compatible ecosystem endpoints."
                       />
                       <FeatureCard
                         icon={<CheckCircle2 className="text-teal-400" size={28} />}
                         title="Built-in Best Practices"
                         desc="Error handling, timeouts, graceful degredation, and rate-limiting primitives are baked right into the framework architecture."
                       />
                       <FeatureCard
                         icon={<Zap className="text-amber-400" size={28} />}
                         title="Interactive UIs"
                         desc="Easily define and serve rich, interactive UI components that can render right inside modern LLM chat interfaces."
                       />
                       <FeatureCard
                         icon={<BookOpen className="text-rose-400" size={28} />}
                         title="First-Class Docs"
                         desc="Comprehensive tutorials, API references, and copy-paste examples to get you shipping intelligent tools faster."
                       />
                    </div>
                 </div>
              </section>
            </>
          ) : (
            <div className="max-w-4xl pt-8 pb-32">
               <motion.div 
                  key={activeDocSection} 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="prose prose-invert prose-indigo max-w-none"
                >
                  <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6 capitalize border-b border-slate-200 dark:border-slate-800 pb-4">
                     {activeDocSection.replace('-', ' ')}
                  </h1>
                  <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
                     {['welcome', 'installation', 'quickstart'].includes(activeDocSection) ?
                       `FastMCP documentation is structured to help you get up to speed quickly with the Model Context Protocol in Python.` :
                       `Detailed documentation for the ${activeDocSection.replace('-', ' ')} feature of FastMCP. Learn how to configure and use this aspect of the framework effectively.`}
                  </p>
                  
                  {activeDocSection === 'welcome' && (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">Why FastMCP?</h3>
                      <ul className="space-y-3 text-slate-600 dark:text-slate-400 list-disc pl-5">
                        <li>It abstracts away the raw JSON-RPC messaging</li>
                        <li>Automatically converts Python type hints to JSON Schemas</li>
                        <li>Provides built-in debugging and interactivity</li>
                      </ul>
                    </div>
                  )}

                  {activeDocSection === 'installation' && (
                    <div className="space-y-6">
                      <p className="text-slate-700 dark:text-slate-300">You can install FastMCP directly from PyPI using pip:</p>
                      <CodeBlock code="pip install fastmcp" />
                      <p className="text-slate-700 dark:text-slate-300">For optional UI dependencies, run:</p>
                      <CodeBlock code="pip install fastmcp[ui]" />
                    </div>
                  )}
                  
                  {activeDocSection === 'quickstart' && (
                    <div className="space-y-6">
                      <p className="text-slate-700 dark:text-slate-300">Here is the minimal setup to expose a Python function to an LLM:</p>
                      <CodeBlock code={codeExample} />
                    </div>
                  )}

                  {activeDocSection === 'whats-new' && (
                    <div className="space-y-4">
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                         <h4 className="text-slate-900 dark:text-white font-medium mb-1">v1.2.0 - Interactive UIs</h4>
                         <p className="text-slate-600 dark:text-slate-400 text-sm">Added support for rendering React components inside chat sessions.</p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                         <h4 className="text-slate-900 dark:text-white font-medium mb-1">v1.1.0 - Streaming Support</h4>
                         <p className="text-slate-600 dark:text-slate-400 text-sm">Real-time generator yielding for long-running MCP tool executions.</p>
                      </div>
                    </div>
                  )}

                  {['servers-overview', 'core-components', 'working-tools', 'mcp-providers', 'interactivity', 'extensibility', 'auth', 'deployment', 'apps-overview', 'apps-quickstart'].includes(activeDocSection) && (
                     <div className="space-y-6">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 mb-4">
                           <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 capitalize">{activeDocSection.replace('-', ' ')} Guide</h3>
                           <p className="text-slate-600 dark:text-slate-400 mb-4">
                             This section covers the essential concepts and API references for building and scaling FastMCP applications.
                             Explore the data handling, core architecture, and interactive elements provided by the framework.
                           </p>
                           <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-lg border border-slate-200 dark:border-slate-800 font-mono text-sm text-indigo-300">
                              # Example Usage<br/>
                              from fastmcp import {activeDocSection.split('-')[0].charAt(0).toUpperCase() + activeDocSection.split('-')[0].slice(1)}<br/>
                              <br/>
                              # Initialize the module<br/>
                              module = {activeDocSection.split('-')[0].charAt(0).toUpperCase() + activeDocSection.split('-')[0].slice(1)}()<br/>
                              module.setup()
                           </div>
                        </div>
                     </div>
                  )}
               </motion.div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Chatbot */}
      <Chatbot />

      {/* Footer */}
      {view === 'landing' && (
        <footer className="border-t border-slate-200 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-950 py-12 px-6 text-center text-slate-500">
           <div className="flex justify-center items-center space-x-2 mb-6">
              <Zap className="text-slate-600 fill-slate-700" size={20} />
              <span className="font-bold text-xl text-slate-700 dark:text-slate-300">FastMCP</span>
           </div>
           <p className="mb-8">The standard for Python LLM Tooling.</p>
           <div className="flex justify-center space-x-8 text-sm font-medium">
              <button onClick={handleOpenDocs} className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors">Documentation</button>
              <a href="https://github.com/kavyagupta03july-svg/FastMCP" target="_blank" rel="noreferrer" className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors">GitHub</a>
              <a href="#" className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors">PyPI</a>
           </div>
        </footer>
      )}
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:border-slate-300 dark:border-slate-700 transition-all group shadow-sm">
      <div className="bg-slate-50 dark:bg-slate-950 w-14 h-14 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-800 mb-6 group-hover:scale-110 transition-transform shadow-inner">
         {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{desc}</p>
    </div>
  )
}
