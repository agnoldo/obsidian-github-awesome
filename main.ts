import { App, Modal, Notice, Plugin, PluginSettingTab, Setting, TFile, requestUrl } from 'obsidian';

interface GitHubAwesomeSettings {
	defaultFolder: string;
	frontmatterKey: string;
}

const DEFAULT_SETTINGS: GitHubAwesomeSettings = {
	defaultFolder: 'GitHub Awesome',
	frontmatterKey: 'github-repo'
}

export default class GitHubAwesomePlugin extends Plugin {
	settings: GitHubAwesomeSettings;

	async onload() {
		await this.loadSettings();

		// Comando para baixar um novo README
		this.addCommand({
			id: 'download-github-readme',
			name: 'Download GitHub README',
			callback: () => {
				new GitHubRepoModal(this.app, async (repoUrl, customName) => {
					await this.downloadGitHubReadme(repoUrl, customName);
				}).open();
			}
		});

		// Comando para atualizar todos os READMEs
		this.addCommand({
			id: 'update-all-github-readmes',
			name: 'Update All GitHub READMEs',
			callback: async () => {
				await this.updateAllGitHubReadmes();
			}
		});

		// Adiciona ribbon icon
		this.addRibbonIcon('refresh-cw', 'Update GitHub READMEs', async () => {
			await this.updateAllGitHubReadmes();
		});

		// Adiciona tab de configurações
		this.addSettingTab(new GitHubAwesomeSettingTab(this.app, this));
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	/**
	 * Extrai o owner e repo da URL do GitHub
	 */
	parseGitHubUrl(url: string): { owner: string; repo: string } | null {
		// Aceita URLs como:
		// https://github.com/owner/repo
		// github.com/owner/repo
		// owner/repo
		const patterns = [
			/github\.com\/([^\/]+)\/([^\/\s]+)/,
			/^([^\/]+)\/([^\/\s]+)$/
		];

		for (const pattern of patterns) {
			const match = url.match(pattern);
			if (match) {
				return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
			}
		}

		return null;
	}

	/**
	 * Baixa o README de um repositório GitHub
	 */
	async downloadGitHubReadme(repoUrl: string, customName?: string) {
		const parsed = this.parseGitHubUrl(repoUrl);

		if (!parsed) {
			new Notice('❌ URL do GitHub inválida');
			return;
		}

		const { owner, repo } = parsed;
		const fullRepoUrl = `https://github.com/${owner}/${repo}`;

		try {
			new Notice('⏳ Baixando README...');

			// Tenta baixar o README usando a API do GitHub
			const readmeUrl = `https://raw.githubusercontent.com/${owner}/${repo}/main/README.md`;
			let content: string;

			try {
				const response = await requestUrl(readmeUrl);
				content = response.text;
			} catch (error) {
				// Se falhar com main, tenta master
				const masterUrl = `https://raw.githubusercontent.com/${owner}/${repo}/master/README.md`;
				const response = await requestUrl(masterUrl);
				content = response.text;
			}

			// Define o nome do arquivo
			const fileName = customName || repo;
			const folder = this.settings.defaultFolder;

			// Cria a pasta se não existir
			if (folder && !(await this.app.vault.adapter.exists(folder))) {
				await this.app.vault.createFolder(folder);
			}

			// Adiciona frontmatter
			const frontmatter = `---\n${this.settings.frontmatterKey}: ${fullRepoUrl}\n---\n\n`;
			const fullContent = frontmatter + content;

			// Cria o arquivo
			const filePath = folder ? `${folder}/${fileName}.md` : `${fileName}.md`;

			// Verifica se o arquivo já existe
			const existingFile = this.app.vault.getAbstractFileByPath(filePath);
			if (existingFile instanceof TFile) {
				await this.app.vault.modify(existingFile, fullContent);
				new Notice(`✅ README atualizado: ${fileName}`);
			} else {
				await this.app.vault.create(filePath, fullContent);
				new Notice(`✅ README baixado: ${fileName}`);
			}

		} catch (error) {
			console.error('Erro ao baixar README:', error);
			new Notice(`❌ Erro ao baixar README de ${owner}/${repo}`);
		}
	}

	/**
	 * Atualiza todos os READMEs que têm o atributo github-repo no frontmatter
	 */
	async updateAllGitHubReadmes() {
		const startTime = Date.now();
		new Notice('🔍 Procurando arquivos para atualizar...');

		const files = this.app.vault.getMarkdownFiles();
		let foundCount = 0;
		let updatedCount = 0;
		let errorCount = 0;

		for (const file of files) {
			try {
				const content = await this.app.vault.read(file);
				const frontmatter = this.extractFrontmatter(content);

				if (frontmatter && frontmatter[this.settings.frontmatterKey]) {
					foundCount++;
					const repoUrl = frontmatter[this.settings.frontmatterKey];
					const parsed = this.parseGitHubUrl(repoUrl);

					if (!parsed) {
						errorCount++;
						console.warn(`URL inválida em ${file.path}: ${repoUrl}`);
						continue;
					}

					const { owner, repo } = parsed;

					try {
						// Baixa o novo conteúdo
						const readmeUrl = `https://raw.githubusercontent.com/${owner}/${repo}/main/README.md`;
						let newContent: string;

						try {
							const response = await requestUrl(readmeUrl);
							newContent = response.text;
						} catch (error) {
							// Se falhar com main, tenta master
							const masterUrl = `https://raw.githubusercontent.com/${owner}/${repo}/master/README.md`;
							const response = await requestUrl(masterUrl);
							newContent = response.text;
						}

						// Verifica se o conteúdo mudou
						const oldContent = this.extractContent(content);
						if (newContent !== oldContent) {
							// Mantém o frontmatter original e atualiza o conteúdo
							const frontmatterText = this.buildFrontmatter(frontmatter);
							const fullContent = frontmatterText + newContent;
							await this.app.vault.modify(file, fullContent);
							updatedCount++;
							console.log(`Atualizado: ${file.path}`);
						}

					} catch (error) {
						errorCount++;
						console.error(`Erro ao atualizar ${file.path}:`, error);
					}
				}
			} catch (error) {
				console.error(`Erro ao processar ${file.path}:`, error);
			}
		}

		const endTime = Date.now();
		const duration = ((endTime - startTime) / 1000).toFixed(2);

		// Mostra resultado
		const message = `✅ Atualização concluída!\n\n` +
			`📁 Arquivos encontrados: ${foundCount}\n` +
			`🔄 Arquivos atualizados: ${updatedCount}\n` +
			`❌ Erros: ${errorCount}\n` +
			`⏱️ Tempo: ${duration}s`;

		new Notice(message, 8000);
	}

	/**
	 * Extrai o frontmatter de um conteúdo markdown
	 */
	extractFrontmatter(content: string): Record<string, string> | null {
		const frontmatterRegex = /^---\n([\s\S]*?)\n---\n/;
		const match = content.match(frontmatterRegex);

		if (!match) return null;

		const frontmatterText = match[1];
		const frontmatter: Record<string, string> = {};

		const lines = frontmatterText.split('\n');
		for (const line of lines) {
			const colonIndex = line.indexOf(':');
			if (colonIndex > 0) {
				const key = line.substring(0, colonIndex).trim();
				const value = line.substring(colonIndex + 1).trim();
				frontmatter[key] = value;
			}
		}

		return frontmatter;
	}

	/**
	 * Extrai apenas o conteúdo (sem frontmatter) de um markdown
	 */
	extractContent(content: string): string {
		const frontmatterRegex = /^---\n[\s\S]*?\n---\n/;
		return content.replace(frontmatterRegex, '');
	}

	/**
	 * Constrói o texto do frontmatter a partir de um objeto
	 */
	buildFrontmatter(frontmatter: Record<string, string>): string {
		const lines = Object.entries(frontmatter).map(([key, value]) => `${key}: ${value}`);
		return `---\n${lines.join('\n')}\n---\n\n`;
	}
}

/**
 * Modal para input do repositório GitHub
 */
class GitHubRepoModal extends Modal {
	repoUrl: string = '';
	customName: string = '';
	onSubmit: (repoUrl: string, customName?: string) => void;

	constructor(app: App, onSubmit: (repoUrl: string, customName?: string) => void) {
		super(app);
		this.onSubmit = onSubmit;
	}

	onOpen() {
		const { contentEl } = this;
		contentEl.empty();

		contentEl.createEl('h2', { text: 'Download GitHub README' });

		// Campo para URL do repositório
		new Setting(contentEl)
			.setName('Repository URL')
			.setDesc('Ex: https://github.com/owner/repo ou owner/repo')
			.addText(text => text
				.setPlaceholder('sindresorhus/awesome')
				.setValue(this.repoUrl)
				.onChange(value => {
					this.repoUrl = value;
				}));

		// Campo para nome customizado (opcional)
		new Setting(contentEl)
			.setName('Custom name (optional)')
			.setDesc('Leave empty to use repository name')
			.addText(text => text
				.setPlaceholder('My Custom Name')
				.setValue(this.customName)
				.onChange(value => {
					this.customName = value;
				}));

		// Botões
		new Setting(contentEl)
			.addButton(btn => btn
				.setButtonText('Download')
				.setCta()
				.onClick(() => {
					if (this.repoUrl) {
						this.onSubmit(this.repoUrl, this.customName || undefined);
						this.close();
					} else {
						new Notice('Please enter a repository URL');
					}
				}))
			.addButton(btn => btn
				.setButtonText('Cancel')
				.onClick(() => {
					this.close();
				}));
	}

	onClose() {
		const { contentEl } = this;
		contentEl.empty();
	}
}

/**
 * Tab de configurações do plugin
 */
class GitHubAwesomeSettingTab extends PluginSettingTab {
	plugin: GitHubAwesomePlugin;

	constructor(app: App, plugin: GitHubAwesomePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		containerEl.createEl('h2', { text: 'GitHub Awesome Sync Settings' });

		new Setting(containerEl)
			.setName('Default folder')
			.setDesc('Folder where GitHub READMEs will be saved')
			.addText(text => text
				.setPlaceholder('GitHub Awesome')
				.setValue(this.plugin.settings.defaultFolder)
				.onChange(async (value) => {
					this.plugin.settings.defaultFolder = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Frontmatter key')
			.setDesc('Frontmatter property name to store the GitHub repository URL')
			.addText(text => text
				.setPlaceholder('github-repo')
				.setValue(this.plugin.settings.frontmatterKey)
				.onChange(async (value) => {
					this.plugin.settings.frontmatterKey = value;
					await this.plugin.saveSettings();
				}));
	}
}
