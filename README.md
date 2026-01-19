# Quick Prompt

A simple Chrome extension for managing up to 5 prompts with quick copy functionality.

## Features

- Store up to 5 custom prompts
- Quick copy prompts to clipboard with one click
- Edit and manage prompts easily
- Persistent storage using Chrome storage API

## Installation

### Developer Mode Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right corner)
4. Click "Load unpacked"
5. Select the plugin directory

## Usage

### Adding a Prompt

1. Click the Prompt Manager extension icon
2. Click on any empty slot marked with "+ Add Prompt"
3. Enter a title and content
4. Click "Save"

### Copying a Prompt

1. Click the Prompt Manager extension icon
2. Click the copy button (📋) next to any saved prompt
3. The prompt content will be copied to your clipboard

### Editing a Prompt

1. Click the edit button (✏️) next to any saved prompt
2. Modify the title or content
3. Click "Save" to update

### Deleting a Prompt

1. Click the delete button (🗑️) next to any saved prompt
2. Confirm the deletion

## Files

- `manifest.json` - Chrome extension configuration
- `popup.html` - Main popup interface
- `popup.css` - Styles for the popup
- `popup.js` - Logic for storage, editing, and copying

## Icons

The extension requires icon files in the `icons/` directory:
- `icon16.png` - 16x16 pixels
- `icon48.png` - 48x48 pixels
- `icon128.png` - 128x128 pixels

Replace placeholder icons with your own designs.

## License

MIT
