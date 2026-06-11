const fs = require('fs');
const file = 'f:/Anrigravity/Bin-Masud/frontend/src/app/admin/page.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/className="glass-panel p-8"/g, 'className="glass-panel p-4 md:p-8"');
content = content.replace(/className="glass-panel p-8 min-h-\[600px\]"/g, 'className="glass-panel p-4 md:p-8 min-h-[600px]"');
content = content.replace(/<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">/g, '<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">');
fs.writeFileSync(file, content);
