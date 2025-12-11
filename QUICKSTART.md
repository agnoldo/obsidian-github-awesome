# Guia Rápido de Instalação

## Instalação Rápida

### 1. Instalar Dependências

Abra o terminal na pasta do plugin e execute:

```bash
npm install
```

### 2. Compilar o Plugin

```bash
npm run build
```

### 3. Copiar para o Obsidian

Copie os seguintes arquivos para a pasta de plugins do seu vault:

**Arquivos necessários:**
- `main.js` (gerado após o build)
- `manifest.json`
- `styles.css` (opcional)

**Localização da pasta de plugins:**

- **Windows**: `C:\Users\SeuUsuario\AppData\Roaming\obsidian\YourVaultName\.obsidian\plugins\github-awesome-sync\`
- **macOS**: `/Users/SeuUsuario/Library/Application Support/obsidian/YourVaultName/.obsidian/plugins/github-awesome-sync/`
- **Linux**: `~/.config/obsidian/YourVaultName/.obsidian/plugins/github-awesome-sync/`

**OU** diretamente no seu vault:
```
/caminho/para/seu/vault/.obsidian/plugins/github-awesome-sync/
```

### 4. Ativar o Plugin

1. Abra o Obsidian
2. Vá em Settings (⚙️) → Community plugins
3. Desabilite "Safe mode" se estiver habilitado
4. Clique em "Browse" e procure por "GitHub Awesome Sync"
5. Ative o plugin

### 5. Testar

1. Abra a Command Palette (Ctrl/Cmd + P)
2. Digite "Download GitHub README"
3. Teste com: `sindresorhus/awesome`
4. Veja o README sendo baixado!

## Desenvolvimento (Modo Dev)

Se você quer desenvolver/modificar o plugin:

### 1. Clone na pasta de plugins do seu vault

```bash
cd /caminho/para/seu/vault/.obsidian/plugins/
git clone [URL_DO_SEU_REPO] github-awesome-sync
cd github-awesome-sync
npm install
```

### 2. Inicie o modo de desenvolvimento

```bash
npm run dev
```

Isso irá compilar automaticamente sempre que você fizer alterações no código.

### 3. Recarregue o Obsidian

Após fazer mudanças no código:
- **Windows/Linux**: Ctrl + R
- **macOS**: Cmd + R

## Configurações Recomendadas

Após instalar, configure:

1. **Default folder**: `GitHub Awesome` (ou o nome que preferir)
2. **Frontmatter key**: `github-repo` (mantenha o padrão)

## Exemplos de Repositórios para Testar

```
sindresorhus/awesome
github/gitignore
EbookFoundation/free-programming-books
donnemartin/awesome-aws
fabionoth/awesome-cyber-security
steven2358/awesome-generative-ai
```

## Troubleshooting

### Plugin não aparece?
- Verifique se os arquivos estão na pasta correta
- Recarregue o Obsidian (Ctrl/Cmd + R)
- Veja o console (Ctrl/Cmd + Shift + I) para erros

### Erro ao compilar?
```bash
# Limpe e reinstale
rm -rf node_modules
npm install
npm run build
```

### README não baixa?
- Verifique sua conexão com a internet
- Alguns repos podem usar branch "master" ao invés de "main"
- Verifique o console para erros

## Próximos Passos

1. Baixe alguns repositórios Awesome
2. Configure para rodar atualização semanal
3. Organize suas notas com tags e categorias
4. Use os READMEs como referência no seu trabalho!

## Suporte

Problemas? Sugestões? Abra uma issue no GitHub!
