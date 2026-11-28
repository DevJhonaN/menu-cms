# Menu CMS

Painel administrativo (CMS) do cardápio digital do restaurante. Permite à equipe gerenciar **categorias**, **produtos** e **mesas**, acompanhar as **comandas em aberto** e alterar o **status dos pedidos** (inclusive por um quadro **Kanban** com arrastar e soltar).

Todos os dados vêm da API NestJS do projeto [`menu-backend`](https://github.com/DevJhonaN/menu-backend). Nenhum dado é fixo no código.

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (estilo `base-vega`, o mesmo do `menu-frontend`)
- [Axios](https://axios-http.com): uma única instância em `src/lib/axios.ts`, com `baseURL` lida de `VITE_API_URL`
- [TanStack Query](https://tanstack.com/query): leituras com `useQuery` e gravações com `useMutation` + `invalidateQueries`

## Como executar

Pré-requisitos: Node.js 20+ e o `menu-backend` rodando.

```bash
# 1. Instale as dependências
npm install

# 2. Crie o arquivo .env a partir do exemplo e ajuste a URL da API
cp .env.example .env

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173`.

### Variáveis de ambiente

| Variável       | Descrição                         | Exemplo                 |
| -------------- | --------------------------------- | ----------------------- |
| `VITE_API_URL` | URL base da API NestJS (backend)  | `http://localhost:3000` |

## Funcionalidades

| Área          | Recursos |
| ------------- | -------- |
| Categorias    | Listar (ícone, nome, ordem de exibição, situação), cadastrar, editar e excluir com confirmação |
| Produtos      | Listar (imagem, nome, categoria, preço em R$, vegetariano, novidade), filtrar por categoria, cadastrar, editar (categoria via select da API) e excluir com confirmação |
| Mesas         | Listar, cadastrar, editar e excluir com confirmação |
| Comandas      | Listar somente as comandas `OPENED` (mesa, abertura e valor acumulado) e abrir o detalhe |
| Pedidos       | Itens (produto, quantidade, preço unitário, subtotal), total, badge por status e alteração de status (`NEW`, `PREPARING`, `READY`, `DELIVERED`) |
| Kanban (bônus) | Uma coluna por status; arrastar o cartão grava o novo status na API e a posição é mantida ao recarregar |

Todas as telas tratam os estados de **carregamento**, **erro** e **lista vazia**. Toda gravação mostra um **toast** de sucesso ou erro, e os formulários validam os campos obrigatórios e o preço maior que zero antes de enviar.

## Estrutura de pastas

Segue a mesma organização do `menu-frontend`:

```
src/
├── cases/                 # Um módulo por entidade da API
│   ├── categories/
│   │   ├── components/    # Tabela e formulário
│   │   ├── dtos/          # Tipos dos dados da API
│   │   ├── hooks/         # useQuery / useMutation
│   │   └── services/      # Chamadas HTTP com a instância do Axios
│   ├── products/
│   ├── spots/
│   ├── guest-checks/
│   └── orders/            # Pedidos, alteração de status e Kanban
├── components/
│   ├── common/            # Carregando/erro/lista vazia, diálogo de exclusão
│   ├── layout/            # Header, menu de navegação e layout
│   └── ui/                # Componentes do shadcn/ui
├── lib/                   # Instância do Axios e formatação
└── pages/                 # Uma página por área do CMS
```

## Rotas da API utilizadas

| Método | Rota | Uso |
| ------ | ---- | --- |
| GET/POST | `/categories` | Listar e cadastrar categorias |
| PATCH/DELETE | `/categories/:id` | Editar e excluir categoria |
| GET/POST | `/products?categoryId=&includeInactive=true` | Listar (com filtro) e cadastrar produtos |
| PATCH/DELETE | `/products/:id` | Editar e excluir produto |
| GET/POST | `/spots` | Listar e cadastrar mesas |
| PATCH/DELETE | `/spots/:id` | Editar e excluir mesa |
| GET | `/guest-checks?status=OPENED` | Comandas em aberto (com a mesa e os pedidos) |
| GET | `/guest-checks/:id` | Detalhe da comanda |
| GET | `/orders?guestCheckId=` | Pedidos (com itens, produtos e mesa) |
| PATCH | `/orders/:id/status` | Alterar o status do pedido |

## Dependências adicionadas fora da stack obrigatória

| Dependência | Justificativa |
| ----------- | ------------- |
| `react-router-dom` | Navegação entre as áreas do CMS (mesma biblioteca usada no `menu-frontend`). |
| `@dnd-kit/core` | Arrastar e soltar os cartões no Kanban de pedidos (bônus), biblioteca permitida no enunciado. |
| `sonner` | Toasts de sucesso e erro; é o componente de toast do shadcn/ui. |
| `@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react`, `tw-animate-css` | Dependências instaladas pelo próprio shadcn/ui (as mesmas do `menu-frontend`). |
| `@fontsource-variable/inter` | Fonte Inter (a mesma do `menu-frontend`). |
