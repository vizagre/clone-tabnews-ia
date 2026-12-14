# clone-tabnews-ia

Exemplo utilizado no curso.dev para implementação com agentes de ia

A página inicial consulta, a cada acesso, o total de publicações principais no
TabNews pelo cabeçalho `x-pagination-total-rows` da API pública. Caso a API
esteja indisponível, a página informa que não foi possível consultar o total.

## Qualidade antes do commit

Use Node.js >=22.22.1 (requisito do lint-staged 17) e instale as dependências
com `npm install`. O script `prepare` configura automaticamente o Husky.

Em cada commit, o hook [pre-commit](.husky/pre-commit) executa o lint-staged
apenas nos arquivos staged:

- JavaScript (`js`, `jsx`, `mjs`, `cjs`): `eslint --fix` seguido de
  `prettier --write`.
- Demais arquivos: `prettier --write --ignore-unknown`, formatando os tipos
  suportados, como CSS, JSON e Markdown.

As correções são incluídas automaticamente no commit. Erros que não puderem
ser corrigidos bloqueiam o commit; corrija os arquivos, execute `git add`
e tente novamente. Alterações não staged de arquivos parcialmente staged são
preservadas pelo lint-staged.

Para verificar o projeto manualmente, use `npm run lint` e
`npm run format:check`. Para executar o mesmo fluxo do hook, use
`npx lint-staged` após `git add`.

Use `npm test` para compilar a aplicação, iniciar o servidor de produção
temporariamente em uma porta local disponível e validar as respostas HTTP da
home e de uma rota inexistente. O servidor é encerrado ao terminar os testes,
inclusive em caso de falha ou interrupção.

Configuração baseada na documentação oficial do
[Husky 9.1.7](https://github.com/typicode/husky/blob/v9.1.7/docs/how-to.md#manual-setup)
e do [lint-staged 17.6.3](https://github.com/lint-staged/lint-staged/blob/v17.6.3/README.md#configuration),
com tarefas sequenciais e padrões sem sobreposição para evitar escritas concorrentes.
