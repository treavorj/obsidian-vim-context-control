const { Plugin } = require('obsidian');

// Default plugin settings (empty for now)
const DEFAULT_SETTINGS = {};

class CommandPalettePlugin extends Plugin {
	async onload() {
		await this.loadSettings();
		
		document.addEventListener('keydown', (e) => {
			const el = document.activeElement;
			if (!el || !e.ctrlKey) return;

			const isInOmniSearch = el.closest(".omnisearch-modal");
			const isInAutoCompleteFile = el.closest(".cm-content");
			const isPromptInput = el.classList.contains('prompt-input');

			// If not in valid context, bail
			if (!app.workspace.editorSuggest?.currentSuggest) return;
			if (!((!isInOmniSearch && isPromptInput) || isInAutoCompleteFile)) return;

			// Now handle key logic
			if (e.code === 'KeyJ') {
				e.preventDefault();
				e.stopImmediatePropagation();

				document.dispatchEvent(new KeyboardEvent("keydown", {
					key: "ArrowDown",
					code: "ArrowDown",
					bubbles: true,
				}));
				return;
			}

			if (e.code === 'KeyK') {
				e.preventDefault();
				e.stopImmediatePropagation();

				document.dispatchEvent(new KeyboardEvent("keydown", {
					key: "ArrowUp",
					code: "ArrowUp",
					bubbles: true,
				}));
			}
		}, { capture: true });
	}

	onunload() {
		// No unload behavior yet
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}


// Export the plugin class
module.exports = CommandPalettePlugin;
