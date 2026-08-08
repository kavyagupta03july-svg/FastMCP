import { motion } from 'motion/react';
import { 
  Search, Book, Sparkles, Download, Rocket, 
  Server, Box, PenTool, Layers, MessageSquare, 
  Puzzle, Shield, CloudUpload, AppWindow, 
  Monitor, Sun, Moon, ChevronDown, Wand2
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export type DocSection = string;

interface SidebarProps {
  activeSection: DocSection;
  onSelectSection: (section: DocSection) => void;
  theme: 'system' | 'light' | 'dark';
  setTheme: (theme: 'system' | 'light' | 'dark') => void;
}

export function Sidebar({ activeSection, onSelectSection, theme, setTheme }: SidebarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const NavItem = ({ id, icon: Icon, label, badge, isSelected }: { id: string, icon: any, label: string, badge?: string, isSelected: boolean }) => {
    if (searchQuery && !label.toLowerCase().includes(searchQuery.toLowerCase())) {
      return null;
    }
    
    return (
      <button 
        onClick={() => onSelectSection(id)}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
          isSelected 
            ? 'bg-indigo-500/15 text-indigo-400 font-medium' 
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200'
        }`}
      >
        <div className="flex items-center space-x-3">
          <Icon size={16} className={isSelected ? 'text-indigo-400' : 'text-slate-500'} />
          <span>{label}</span>
        </div>
        {badge && (
          <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded">
            {badge}
          </span>
        )}
      </button>
    );
  };

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="w-64 flex-shrink-0 bg-slate-50 dark:bg-slate-950/50 border-r border-slate-200 dark:border-slate-800/50 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto flex flex-col hide-scrollbar p-4">
      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={14} className="text-slate-500" />
        </div>
        <input 
          ref={searchInputRef}
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search the docs..." 
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm rounded-lg pl-9 pr-12 py-2 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
        />
        <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
          <span className="text-[10px] text-slate-500 font-mono bg-slate-100 dark:bg-slate-800 px-1.5 rounded border border-slate-300 dark:border-slate-700">Ctrl K</span>
        </div>
      </div>

      {/* Dropdown Context */}
      <div className="relative mb-6">
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center justify-between w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <div className="flex items-center space-x-2 text-sm font-medium text-slate-800 dark:text-slate-200">
            <div className="bg-indigo-500/20 p-1 rounded text-indigo-400">
               <Book size={14} />
            </div>
            <span>Documentation</span>
          </div>
          <ChevronDown size={14} className={`text-slate-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isDropdownOpen && (
          <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl overflow-hidden z-20">
            <button onClick={() => onSelectSection('welcome')} className="w-full text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
              <span>FastMCP Docs</span>
            </button>
            <button onClick={() => onSelectSection('servers-overview')} className="w-full text-left px-3 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-slate-600"></span>
              <span>API Reference</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 space-y-6">
        {/* Get Started Section */}
        <div>
          <h4 className="text-xs font-semibold text-slate-500 mb-2 px-1">Get Started</h4>
          <div className="space-y-0.5">
            <NavItem id="welcome" icon={Sparkles} label="Welcome!" isSelected={activeSection === 'welcome'} />
            <NavItem id="installation" icon={Download} label="Installation" isSelected={activeSection === 'installation'} />
            <NavItem id="quickstart" icon={Rocket} label="Quickstart" isSelected={activeSection === 'quickstart'} />
            <NavItem id="whats-new" icon={Wand2} label="What's New" isSelected={activeSection === 'whats-new'} />
          </div>
        </div>

        {/* Servers Section */}
        <div>
          <h4 className="text-xs font-semibold text-slate-500 mb-2 px-1">Servers</h4>
          <div className="space-y-0.5">
            <NavItem id="servers-overview" icon={Server} label="Overview" isSelected={activeSection === 'servers-overview'} />
            <NavItem id="core-components" icon={Box} label="Core Components" isSelected={activeSection === 'core-components'} />
            <NavItem id="working-tools" icon={PenTool} label="Working with Tools" isSelected={activeSection === 'working-tools'} />
            <NavItem id="mcp-providers" icon={Layers} label="MCP Providers" isSelected={activeSection === 'mcp-providers'} />
            <NavItem id="interactivity" icon={MessageSquare} label="Interactivity" isSelected={activeSection === 'interactivity'} />
            <NavItem id="extensibility" icon={Puzzle} label="Extensibility" isSelected={activeSection === 'extensibility'} />
            <NavItem id="auth" icon={Shield} label="Auth" isSelected={activeSection === 'auth'} />
            <NavItem id="deployment" icon={CloudUpload} label="Deployment" isSelected={activeSection === 'deployment'} />
          </div>
        </div>

        {/* Apps Section */}
        <div>
          <h4 className="text-xs font-semibold text-slate-500 mb-2 px-1">Apps</h4>
          <div className="space-y-0.5">
            <NavItem id="apps-overview" icon={AppWindow} label="Overview" isSelected={activeSection === 'apps-overview'} />
            <NavItem id="apps-quickstart" icon={Rocket} label="Quickstart" badge="NEW" isSelected={activeSection === 'apps-quickstart'} />
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/50 flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <button 
            onClick={() => setTheme('system')}
            className={`p-2 rounded-lg transition-colors ${theme === 'system' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <Monitor size={14} />
          </button>
          <button 
            onClick={() => setTheme('light')}
            className={`p-2 rounded-lg transition-colors ${theme === 'light' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <Sun size={14} />
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <Moon size={14} />
          </button>
        </div>
        <span className="text-xs text-slate-600 font-medium">v1.2.0</span>
      </div>
    </div>
  );
}
