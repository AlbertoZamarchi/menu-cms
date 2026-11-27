
# Mater Burguer - Menu CMS

Projeto desenvolvido para a disciplina de Programação do curso
de Sistemas de Informação - UNIMATER, 2026.

## Sobre o projeto

O Menu CMS é um painel administrativo para o gerenciamento
do cardápio digital de um restaurante.

O sistema utiliza a API desenvolvida durante as aulas do
primeiro bimestre, permitindo consultar e alterar informações
armazenadas no banco de dados PostgreSQL do Supabase.

## Funcionalidades

### Categorias

- Listagem das categorias cadastradas.
- Cadastro, edição e exclusão.
- Definição de ícone e ordem de exibição.
- Controle de categorias ativas e inativas.
- Confirmação antes da exclusão.

### Produtos

- Listagem, cadastro, edição e exclusão de produtos.
- Filtro por categoria.
- Cadastro de imagem, descrição e preço.
- Identificação de produtos vegetarianos e novidades.
- Controle de produtos ativos e inativos.
- Validação dos campos obrigatórios e do preço.

### Mesas

- Listagem das mesas.
- Cadastro, edição e exclusão.
- Controle de mesas ativas e inativas.
- Confirmação antes da exclusão.

### Comandas

- Consulta das comandas abertas.
- Identificação da mesa e data de abertura.
- Visualização do valor total da comanda.
- Consulta dos pedidos vinculados.

### Pedidos

- Visualização dos produtos de cada pedido.
- Quantidade, preço unitário e subtotal.
- Exibição do valor total.
- Alteração do status do pedido.

### Kanban

O Kanban permite acompanhar os pedidos por meio de quatro
colunas:

- Novo (NEW)
- Em preparação (PREPARING)
- Pronto (READY)
- Entregue (DELIVERED)

Os cartões podem ser movimentados entre as colunas utilizando
drag and drop. A alteração do status é enviada para a API,
mantendo os dados atualizados no banco.

## Tecnologias utilizadas

- ReactJS
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Axios
- TanStack Query

## Dependências adicionais

| Biblioteca | Finalidade |
| --- | --- |
| @dnd-kit/core | Movimentação dos cartões do Kanban por drag and drop. |
| react-router-dom | Navegação entre as páginas do CMS. |
| lucide-react | Ícones do menu e dos botões de ação. |
| sonner | Mensagens de sucesso e erro. |
| @base-ui/react | Componentes utilizados pela estrutura do shadcn/ui. |
| class-variance-authority | Organização das variações de estilo dos componentes. |
| cn | Composição de classes CSS. |
| next-themes | Suporte de temas utilizado pelo componente de notificações. |
| @fontsource-variable/inter | Fonte utilizada na interface. |
| tw-animate-css | Animações dos componentes da interface. |
| @tailwindcss/vite | Integração do Tailwind CSS com o Vite. |
| react-dom | Renderização dos componentes React no navegador. |

As dependências de desenvolvimento incluem TypeScript,
ESLint, plugins de integração com React e definições de
tipos utilizadas durante o desenvolvimento e a compilação.

## Estrutura do projeto

    src/
        cases/
            categories/
            products/
            spots/
            guest-checks/
            orders/
        components/
            ui/
            kanban/
        lib/
        pages/
            categories/
            products/
            spots/
            guest-checks/
            kanban/
        App.tsx
        main.tsx
        index.css

Os casos de uso são organizados em DTOs, services e hooks.

Os DTOs definem a estrutura dos dados. Os services realizam
as requisições HTTP utilizando Axios e os hooks utilizam
TanStack Query para gerenciar as consultas e alterações.

## Requisitos para execução

- Node.js compatível com a versão utilizada pelo Vite.
- NPM.
- Menu-backend configurado e em execução.
- Banco de dados configurado no backend.

## Instalação

Clone o repositório:

    git clone https://github.com/AlbertoZamarchi/menu-cms.git

Acesse a pasta do projeto:

    cd menu-cms

Instale as dependências:

    npm install

## Configuração

Crie um arquivo .env utilizando o arquivo .env.example
como referência.

    VITE_API_URL=http://localhost:3000

A variável VITE_API_URL define o endereço da API utilizada
pelo CMS.

O arquivo .env não deve ser publicado no GitHub.

## Executando o backend

Repositório da API:

https://github.com/AlbertoZamarchi/menu-backend

Com as dependências instaladas e o banco de dados
configurado, execute no diretório menu-backend:

    npm run start:dev

A API deverá estar disponível na porta 3000.

## Executando o CMS

No diretório menu-cms, execute:

    npm run dev -- --port 5174 --strictPort

Acesse no navegador:

    http://localhost:5174

## Rotas do CMS

| Rota | Funcionalidade |
| --- | --- |
| /categories | Gerenciamento de categorias |
| /products | Gerenciamento de produtos |
| /spots | Gerenciamento de mesas |
| /guest-checks | Consulta de comandas e pedidos |
| /kanban | Acompanhamento dos pedidos |

## Compilação

Para gerar a versão de produção:

    npm run build

Para visualizar a versão compilada:

    npm run preview

## Integração com a API

As requisições são realizadas através de uma instância
centralizada do Axios.

As consultas utilizam useQuery e as operações de cadastro,
edição, exclusão e alteração de status utilizam useMutation.

Após as alterações, as consultas relacionadas são
invalidadas para atualizar as informações da interface.

## Observações

O CMS depende do funcionamento da API e da conexão do
backend com o banco de dados.

A auditoria das dependências apresentou vulnerabilidades
que não foram corrigidas automaticamente devido a um
problema de resolução das dependências. A atualização
dessas bibliotecas fica como melhoria futura.

## Autor

Alberto Zamarchi

Sistemas de Informação - UNIMATER

PRM - 2026
