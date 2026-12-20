# Gerador de Projeto PNAE – COOPERVALES

Aplicação web pública, sem login, construída para implantação na Vercel. O código fica no GitHub. Não usa Supabase nem banco de dados.

## Como funciona
- Recebe `.xlsx` e `.xlsm` com as abas `DADOS_COOPERATIVA`, `AGRICULTORES`, `PRODUTOS` e `LANCAMENTOS`.
- Lê os valores armazenados no arquivo Excel (incluindo resultados em cache de fórmulas).
- Gera um DOCX com identificação da cooperativa, agricultores, quadro 5 individual por agricultor, totalização por produto, valores individuais e página de conferência.
- Não grava o arquivo recebido em banco de dados.

## Implantação
1. Criar um repositório GitHub e enviar todos os arquivos desta pasta.
2. Na Vercel, importar esse repositório e manter as configurações padrão de Next.js.
3. A Vercel executa `npm install` e `npm run build` automaticamente.

## Observações técnicas
- A aba `BASE DO PROEJTO` da planilha analisada estava vazia. Por isso, esta primeira versão totaliza os lançamentos; não confere quantidade contra a previsão do edital.
- O Word é gerado programaticamente com os quadros do modelo aprovado como referência. O arquivo de referência foi incluído em `public/` para consulta, mas não é usado como arquivo de mesclagem.
- Antes de uso oficial, revisar formatação e conteúdo de todas as seções e validar o documento com a equipe responsável.
