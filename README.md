# clone-tabnews-ia
Exemplo utilizado no curso.dev para implementação com agentes de ia

A página inicial consulta, a cada acesso, o total de publicações principais no
TabNews pelo cabeçalho `x-pagination-total-rows` da API pública. Caso a API
esteja indisponível, a página informa que não foi possível consultar o total.
