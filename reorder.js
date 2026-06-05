const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf-8');

const configRegex = /(    <!-- Interactive Customizer[\s\S]*?    <\/section>\r?\n)/;
const match = content.match(configRegex);

if (match) {
    const configText = match[1];
    
    // Remove from original place
    content = content.replace(configText, '');
    
    // Insert before Contact section
    content = content.replace('    <!-- Contact / Proposal Section -->', configText + '\n    <!-- Contact / Proposal Section -->');
    
    fs.writeFileSync('index.html', content, 'utf-8');
    console.log('Reordering complete.');
} else {
    console.log('Configurador section not found.');
}
