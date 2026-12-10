# Café Central — Andamento do Projeto

## Objetivo
Sistema de gerenciamento de vendas e pedidos para um café.

## Concluído

# Segurança e Autenticação
- [x] Implementação do hash de senhas
- [x] Implementação do AuthGuard

# Category
- [x] Módulo Category
- [x] Listar Categorias(Get)
- [x] Criar Categorias(Post)
- [x] Apagar Categoria(Delete)

# Product

-[x] Módulo de Produto
-[x] Criação de Produto(Post)
-[x] Listar Produtos(Get)
-[x] Buscar Produto por identificador(Get)
-[x] Apagar Produto(Delete)

# Payment
- [x] Criação de Pagamento(Post)
- [x] Confirmação de Pagamento(Post)

# Order
- [x] Módulo Order
- [x] Criação de Order(Post)
- [x] Listar Orders(Get)
- [x] Buscar Order por identificador(Get)
- [x] Apagar Order(Delete)

# OrderItem

# Employee
- [x] Módulo Employee
- [x] Criação de Employee(Post)

# OrderItem
- [x] Adicionar produto e quantidade a uma ordem (POST /order/:orderId/items)
- [x] Alterar a quantidade ou remover item de ordem WAITING
- [x] Excluir ordem WAITING sem pagamento associado

---------------------------------------------------

## Ideias

- Eu posso criar um operador apenas para o online(Employee Role, E o nome: Online).
- Rastreador de ordens
- Comanda de cozinha
- Ponto de melhora No Payment, o paymentId é ao mesmo tempo chave primária e chave estrangeira do pedido (fields: [paymentId]). Isso força um pagamento por pedido, com o mesmo id. Funciona agora, mas bloqueia pagamento dividido (parte dinheiro, parte cartão) e tentativa de pagamento recusada seguida de outra. Se esses casos puderem aparecer, o ideal é um orderId separado. Se não, deixe como está e não gaste tempo nisso agora.

## Em desenvolvimento
- [ ] Atualizar produto
- [ ] Módulo Employee
- [ ] Módulo OrderItem
- [ ] Módulo de Cliente

## Próximas etapas
- [ ] Fluxo completo de venda no balcão
- [ ] Testes automatizados

## Decisões arquiteturais
- NestJS para backend.
- PostgreSQL para banco de dados.
- Prisma para ORM.
- Repository Pattern para persistência.
- Dependency Injection para gerenciamento de dependências.
- Bcrypt para hash de senhas.


