const fs = require('fs');
const glob = require('glob');

const replacements = {
  'bg-slate-950': 'bg-slate-50 dark:bg-slate-950',
  'bg-slate-900': 'bg-white dark:bg-slate-900',
  'bg-slate-800': 'bg-slate-100 dark:bg-slate-800',
  'border-slate-800': 'border-slate-200 dark:border-slate-800',
  'border-slate-700': 'border-slate-300 dark:border-slate-700',
  'text-slate-300': 'text-slate-700 dark:text-slate-300',
  'text-slate-400': 'text-slate-600 dark:text-slate-400',
  'text-slate-500': 'text-slate-500 dark:text-slate-500',
  'text-white': 'text-slate-900 dark:text-white',
};

const files = glob.sync('src/**/*.tsx');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  Object.entries(replacements).forEach(([darkClass, newClass]) => {
    // Only replace if it doesn't already have a dark: or similar prefix, just raw class
    const regex = new RegExp(`(?<!dark:)\\b${darkClass}\\b(?!\\s*dark:)`, 'g');
    content = content.replace(regex, newClass);
  });

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
});
