# GitHub Awesome Sync

Plugin para Obsidian que permite baixar e sincronizar READMEs de repositórios GitHub "Awesome" diretamente no seu vault.

## Funcionalidades

- **Download de READMEs**: Baixe READMEs de repositórios GitHub com um comando simples
- **Rastreamento automático**: Adiciona automaticamente a URL do repositório no frontmatter da nota
- **Sincronização em lote**: Atualize todos os READMEs baixados com um único comando
- **Nomes personalizados**: Escolha um nome customizado para cada README ou use o nome do repositório
- **Estatísticas de atualização**: Veja quantos arquivos foram encontrados, atualizados e o tempo total gasto
- **Botão na barra lateral**: Acesso rápido para atualizar todos os READMEs

## Instalação

### Instalação Manual (Recomendada para desenvolvimento)

1. Clone ou baixe este repositório
2. Execute `npm install` para instalar as dependências
3. Execute `npm run build` para compilar o plugin
4. Copie os arquivos `main.js` e `manifest.json` para a pasta do plugin:
   - Windows: `%APPDATA%\Obsidian\plugins\github-awesome-sync\`
   - macOS: `~/Library/Application Support/obsidian/plugins/github-awesome-sync/`
   - Linux: `~/.config/obsidian/plugins/github-awesome-sync/`
5. Recarregue o Obsidian
6. Ative o plugin em Settings → Community plugins

### Instalação para Desenvolvimento (Hot Reload)

1. Clone este repositório dentro da pasta `.obsidian/plugins/` do seu vault:
   ```bash
   cd /caminho/para/seu/vault/.obsidian/plugins/
   git clone https://github.com/seu-usuario/obsidian-github-awesome-sync github-awesome-sync
   cd github-awesome-sync
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o modo de desenvolvimento (compilação automática):
   ```bash
   npm run dev
   ```
4. Ative o plugin no Obsidian (Settings → Community plugins)
5. Recarregue o Obsidian sempre que fizer alterações (Ctrl+R ou Cmd+R)

## Uso

### Baixar um README

1. Abra a Command Palette (Ctrl/Cmd + P)
2. Digite "Download GitHub README"
3. Insira a URL do repositório:
   - Formato completo: `https://github.com/sindresorhus/awesome`
   - Formato curto: `sindresorhus/awesome`
4. (Opcional) Insira um nome customizado para o arquivo
5. Clique em "Download"

O README será baixado e salvo na pasta configurada (padrão: `GitHub Awesome/`) com o seguinte frontmatter:

```yaml
---
github-repo: https://github.com/sindresorhus/awesome
---
```

### Atualizar todos os READMEs

Existem duas formas de atualizar todos os READMEs:

#### Opção 1: Command Palette
1. Abra a Command Palette (Ctrl/Cmd + P)
2. Digite "Update All GitHub READMEs"
3. Aguarde o processo finalizar

#### Opção 2: Botão na Barra Lateral
1. Clique no ícone de atualização (🔄) na barra lateral esquerda
2. Aguarde o processo finalizar

Ao final, você verá uma notificação com:
- Número de arquivos encontrados com o atributo `github-repo`
- Número de arquivos que foram atualizados (apenas os que mudaram)
- Número de erros encontrados
- Tempo total gasto na operação

### Configurações

Acesse as configurações do plugin em Settings → GitHub Awesome Sync:

- **Default folder**: Pasta onde os READMEs serão salvos (padrão: `GitHub Awesome`)
- **Frontmatter key**: Nome do atributo no frontmatter que armazena a URL do repositório (padrão: `github-repo`)

## Exemplos de Uso

### Catálogo de ferramentas de IA

```
1. Baixar: https://github.com/steven2358/awesome-generative-ai
2. Nome customizado: "Awesome AI Tools"
3. Resultado: nota "Awesome AI Tools.md" com README completo
```

### Lista de recursos de Segurança Cibernética

```
1. Baixar: https://github.com/fabionoth/awesome-cyber-security
2. Sem nome customizado (usa "awesome-cyber-security")
3. Resultado: nota "awesome-cyber-security.md"
```

### Atualização periódica

Execute "Update All GitHub READMEs" semanalmente para manter suas listas atualizadas com os últimos recursos adicionados pelos mantenedores.

## Estrutura do Frontmatter

Cada nota baixada terá o seguinte frontmatter:

```yaml
---
github-repo: https://github.com/owner/repository
---
```

Você pode adicionar outros campos manualmente:

```yaml
---
github-repo: https://github.com/sindresorhus/awesome
tags: [recursos, programação, awesome]
category: Listas
last-updated: 2025-12-10
---
```

**Importante**: O campo `github-repo` não deve ser removido ou alterado, pois é usado pelo plugin para identificar e atualizar o arquivo.

## Desenvolvimento

### Estrutura do Projeto

```
obsidian-github-awesome-sync/
├── main.ts              # Código principal do plugin
├── manifest.json        # Metadados do plugin
├── package.json         # Dependências e scripts
├── tsconfig.json        # Configuração TypeScript
├── esbuild.config.mjs   # Configuração de build
└── README.md           # Este arquivo
```

### Scripts Disponíveis

- `npm run dev` - Modo de desenvolvimento com compilação automática
- `npm run build` - Build de produção
- `npm run version` - Atualiza versão do plugin

### Tecnologias Utilizadas

- TypeScript
- Obsidian API
- esbuild (bundler)

## Resolução de Problemas

### O plugin não aparece nas configurações

- Verifique se os arquivos `main.js` e `manifest.json` estão na pasta correta
- Certifique-se de recarregar o Obsidian após copiar os arquivos
- Verifique o console (Ctrl/Cmd + Shift + I) para erros

### Erro ao baixar README

- Verifique se a URL do repositório está correta
- Alguns repositórios podem ter o README em branches diferentes (o plugin tenta `main` e `master`)
- Repositórios privados não são suportados

### README não atualiza

- Certifique-se de que o frontmatter contém o campo correto (padrão: `github-repo`)
- Verifique se a URL no frontmatter está correta
- O plugin só atualiza arquivos cujo conteúdo mudou no GitHub

## Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Reportar bugs
2. Sugerir novas funcionalidades
3. Enviar pull requests

## Licença

MIT License - Sinta-se livre para usar e modificar este plugin.

## Autor

Desenvolvido para facilitar o acompanhamento de repositórios Awesome no Obsidian.

---

**Nota**: Este plugin não é oficialmente afiliado ao Obsidian ou ao GitHub.
