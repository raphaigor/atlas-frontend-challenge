# Atlas Pro - Catálogo de Profissionais

Aplicação web desenvolvida para o desafio técnico front-end da Atlas Technologies. A solução usa Nuxt, Vue 3 e TypeScript para apresentar um catálogo responsivo com mais de 500 profissionais autônomos, filtros, ordenação, carregamento incremental e página de detalhes.

## Funcionalidades

- Listagem com 720 profissionais gerados localmente.
- Busca por nome ou profissão.
- Filtros por categoria e disponibilidade.
- Ordenação por recomendação, preço, avaliação e distância.
- Scroll infinito com carregamento sob demanda em blocos de 24 cards.
- Skeleton loading no carregamento inicial e durante a busca simulada por novos registros.
- Favoritos com Pinia, persistência em `localStorage` e página dedicada para consulta rápida.
- Página dedicada para perfil do profissional com foto, descrição, preço, avaliação, serviços, localização e galeria.
- Imagens locais em `public/images` para fotos de perfil e galeria.
- Layout mobile first, responsivo e com feedback visual para carregamentos.

## Tecnologias e ferramentas

- Nuxt 3
- Vue 3
- TypeScript
- CSS nativo
- Pinia
- Vitest
- Playwright
- pnpm
- Nuxt DevTools
- `@nuxt/image` para otimização, dimensionamento e geração de formatos modernos das imagens
- `@nuxtjs/google-fonts` para baixar a fonte no build e evitar chamadas externas em runtime

O Nuxt foi escolhido por entregar uma base organizada para Vue 3 com roteamento, SSR/build de produção, auto imports e boa experiência de desenvolvimento. O TypeScript foi usado para deixar contratos de dados e funções de catálogo mais explícitos.

Vitest cobre regras de negócio puras com execução rápida. Playwright cobre fluxos reais da interface em desktop e mobile, validando o comportamento percebido pela pessoa usuária.

## Como rodar

```bash
pnpm install
pnpm dev
```

Build de produção:

```bash
pnpm build
pnpm preview
```

Build estático para hospedagem PHP/Apache simples:

```bash
pnpm generate
```

Envie o conteúdo de `.output/public` para a pasta pública da hospedagem. Não teste abrindo `index.html` direto pelo navegador, porque `file://` bloqueia os módulos JavaScript e o `_payload.json` por CORS. Teste sempre via HTTP:

```bash
pnpm preview:static
```

Se o projeto for publicado em uma subpasta, gere informando a base da URL. Exemplo para `https://dominio.com/atlas/` no PowerShell:

```powershell
$env:NUXT_APP_BASE_URL='/atlas/'
pnpm generate
```

No bash/zsh:

```bash
NUXT_APP_BASE_URL=/atlas/ pnpm generate
```

O arquivo `public/.htaccess` é copiado para o build e faz o fallback para `200.html`, necessário para rotas como `/favoritos` e `/profissionais/123` em hospedagens Apache.

Validação de tipos:

```bash
pnpm typecheck
```

Testes automatizados:

```bash
pnpm test:unit
pnpm test:e2e
pnpm test
```

Caso seja a primeira execução dos testes E2E na máquina:

```bash
pnpm exec playwright install chromium
```

## Decisões técnicas

Os dados ficam em `utils/professionals.ts` e são gerados de forma determinística. Essa abordagem garante uma base grande para busca, filtros e paginação sem depender de API externa durante a avaliação.

A regra de busca, filtros e ordenação foi extraída para `utils/catalog.ts`. Isso mantém a página mais simples e permite testar o comportamento principal com Vitest sem precisar montar a interface.

Os favoritos ficam em uma store Pinia (`stores/favorites.ts`) e são persistidos no `localStorage`. A store centraliza as ações de adicionar, remover e consultar favoritos, permitindo reaproveitar o estado no header, nos cards, na página de detalhe e na rota `/favoritos`.

As imagens de perfil e galeria usam arquivos locais em `public/images`, com paths absolutos compatíveis com o IPX do `@nuxt/image`. A base alterna entre uma imagem de perfil masculina e uma feminina, e os perfis compartilham uma galeria com três imagens reais do projeto. A renderização usa `NuxtImg` para manter dimensões explícitas, aplicar formatos modernos e reduzir o custo de carregamento das imagens na listagem e no detalhe.

## Carregamento, performance e usabilidade

O carregamento incremental limita a primeira renderização a 24 cards, reduzindo o trabalho inicial de DOM e melhorando a experiência percebida em dispositivos móveis.

A listagem usa scroll infinito com `IntersectionObserver`. Quando a pessoa chega ao fim da lista, a aplicação simula uma pequena latência antes de liberar o próximo bloco de registros. Essa decisão demonstra como a interface se comportaria ao buscar uma nova página em uma API real, sem travar a tela ou exigir uma ação manual de clique.

Os skeletons aparecem imediatamente no carregamento inicial e também durante a busca simulada de mais profissionais. Eles mantêm a estrutura dos cards e reduzem a sensação de tela parada enquanto novos dados são preparados.

- Imagens são renderizadas com `NuxtImg`, possuem `width`, `height`, `sizes`, `alt` e `loading="lazy"` quando estão em listas ou galerias.
- O layout usa dimensões estáveis para cards, avatares e galeria.
- Skeletons reaproveitam as dimensões dos cards finais para evitar saltos visuais durante carregamentos.
- A fonte é configurada para download durante o build.
- Os controles usam labels semânticos, foco visível nativo e HTML de formulário.
- A página de detalhe usa rota própria, facilitando compartilhamento e SEO.

## Acessibilidade

- Campos de busca, filtros e ordenação usam `label` semântico.
- O feedback de carregamento usa `role="status"` e `aria-live="polite"`.
- Imagens possuem textos alternativos.
- Cards são links navegáveis para a página de perfil.
- A página de erro oferece caminho de retorno para o catálogo.

## Testes automatizados

A cobertura automatizada combina testes unitários e testes end-to-end.

Testes unitários com Vitest:

- busca por nome;
- busca por profissão;
- filtros combinados por categoria e disponibilidade;
- ordenação por preço e avaliação;
- estado sem resultados.

Testes E2E com Playwright:

- skeleton inicial antes da primeira listagem;
- renderização dos 24 primeiros cards;
- busca e estado vazio;
- scroll infinito carregando mais cards;
- navegação para o perfil do profissional;
- favoritos com Pinia, persistência local e página dedicada;
- execução em desktop e mobile.

Os seletores `data-testid` foram adicionados apenas nos pontos necessários para estabilizar a suíte E2E sem acoplar os testes a classes visuais.

Comandos:

```bash
pnpm test:unit
pnpm test:e2e
pnpm test
```

## Uso de IA

Foi utilizado Codex como apoio para planejamento, implementação, revisão e documentação da solução.

## Melhorias futuras

- Persistir filtros na URL para compartilhamento de busca.
- Integrar uma API real com paginação server-side.
- Incluir métricas de Web Vitals em produção.
