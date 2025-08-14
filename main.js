const { Plugin } = require('obsidian');

// Default plugin settings (empty for now)
const DEFAULT_SETTINGS = {};

class CommandPalettePlugin extends Plugin {
	async onload() {
		await this.loadSettings();

		// Command: Navigate Down in Suggest Menu
		this.addCommand({
			id: 'suggest-move-down',
			name: 'Navigate Down in Suggest Menu',
			hotkeys: [{ modifiers: ["Ctrl"], key: "j" }],
			callback: () => {
				// Try to find any active suggestion/completion popup
				const suggestionEl = document.querySelector('.suggestion-container.mod-open .suggestion.is-selected');
				if (suggestionEl) {
					const nextEl = suggestionEl.nextElementSibling;
					if (nextEl) {
						suggestionEl.classList.remove('is-selected');
						nextEl.classList.add('is-selected');
						nextEl.scrollIntoView({ block: 'nearest' });
					}
				} else {
					// Try arrow down key simulation
					const activeElement = document.activeElement;
					if (activeElement) {
						const event = new KeyboardEvent('keydown', {
							key: 'ArrowDown',
							bubbles: true,
							cancelable: true
						});
						activeElement.dispatchEvent(event);
					}
				}
			}
		});

		// Command: Navigate Up in Suggest Menu
		this.addCommand({
			id: 'suggest-move-up',
			name: 'Navigate Up in Suggest Menu',
			hotkeys: [{ modifiers: ["Ctrl"], key: "k" }],
			callback: () => {
				// Try to find any active suggestion/completion popup
				const suggestionEl = document.querySelector('.suggestion-container.mod-open .suggestion.is-selected');
				if (suggestionEl) {
					const prevEl = suggestionEl.previousElementSibling;
					if (prevEl) {
						suggestionEl.classList.remove('is-selected');
						prevEl.classList.add('is-selected');
						prevEl.scrollIntoView({ block: 'nearest' });
					}
				} else {
					// Try arrow up key simulation
					const activeElement = document.activeElement;
					if (activeElement) {
						const event = new KeyboardEvent('keydown', {
							key: 'ArrowUp',
							bubbles: true,
							cancelable: true
						});
						activeElement.dispatchEvent(event);
					}
				}
			}
		});
	}

	onunload() {}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

// Export the plugin class
module.exports = CommandPalettePlugin;
