import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract configurador section
config_pattern = re.compile(r'(    <!-- Interactive Customizer.*?    </section>\n)', re.DOTALL)
config_match = config_pattern.search(content)

if config_match:
    config_text = config_match.group(1)
    
    # Remove configurador from original place
    content = content.replace(config_text, '')
    
    # Insert configurador before Contact section
    content = content.replace('    <!-- Contact / Proposal Section -->', config_text + '\n    <!-- Contact / Proposal Section -->')
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print('Reordering complete.')
else:
    print('Configurador section not found.')
