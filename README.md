# Projeto Full Stack (Next.js + NestJS + Prisma + Docker)

## Introdução

Este projeto é um **e-commerce** desenvolvido como parte de um **desafio**, composto por um frontend em Next.js e um backend em NestJS. Ele utiliza Prisma como ORM, Kafka para comunicação assíncrona entre serviços e parte da infraestrutura é executada via Docker.

---

## 🏗️ Arquitetura

A arquitetura segue o padrão **cliente-servidor**, com divisão clara de responsabilidades:

- **Frontend (Next.js)**

  - Interface do usuário
  - Comunicação com a API via chamadas HTTP
  - Gerenciamento de estado do carrinho e autenticação via JWT armazenado no browser

- **Backend (NestJS)**

  - API REST
  - Autenticação e autorização
  - Regras de negócio
  - Integração com banco via Prisma ORM

- **Banco de Dados**
  - PostgreSQL

### Fluxo Geral

1. O usuário acessa o frontend
2. O frontend faz chamadas HTTP para o backend
3. O backend processa regras de negócio e acessa o banco
4. O backend retorna dados para o frontend renderizar a interface

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- Docker e Docker Compose instalados
- Node.js (se quiser rodar fora do Docker)

### 🐳 Subindo Infraestrutura com Docker

Atualmente, apenas **Kafka** e **PostgreSQL** sobem via Docker.

Na raiz do projeto, execute:

```bash
docker compose up -d
```

Isso irá subir:

- Kafka
- PostgreSQL

### Rodando o Backend (NestJS + Microserviços)

O backend é composto pelo servidor principal e três microserviços:

- **Pagamento**: simula processamento assíncrono e envia eventos Kafka
- **Estoque**: valida disponibilidade de produtos
- **Pedido**: atualiza status com base nas mensagens

Cada um pode ser iniciado com:

```bash
cd ecommerce-back
npm install
npx prisma migrate dev
npm run start:dev
```

### Rodando o Frontend sem Docker (opcional)

```bash
cd ecommerce-front
npm install
npm run dev
```

---

## 🔐 Segurança

A autenticação é baseada em **JWT**, utilizando o algoritmo **RS256** com **chave privada** para assinar os tokens e **chave pública** para validar. Dessa forma, o servidor pode validar tokens sem precisar compartilhar segredos.

O sistema diferencia permissões entre:

- **Admin** (gerencia produtos)
- **Cliente** (realiza compras e acompanha pedidos)

Essa separação é feita via Guards e Decorators no NestJS.

---

## 🧱 Infraestrutura

A comunicação assíncrona entre os serviços é feita via **Apache Kafka**, garantindo desacoplamento e processamento distribuído.

- O microserviço de **Pagamento** publica eventos de confirmação/reprovação
- O microserviço de **Estoque** valida quantidades e publica atualizações
- O microserviço de **Pedido** atualiza o status conforme os eventos

O banco **PostgreSQL** armazena dados do e-commerce.

---

## 💻 Funcionalidades do Frontend

- **Listagem de produtos**
- **Busca de produtos**
- **Carrinho** (com gerenciamento de itens)
- **Login e Cadastro**
- **Finalização do pedido**
- **Tela de acompanhamento de pedidos**

---

## 🔄 Trade-Offs

| Decisão                    | Vantagem                                                  | Desvantagem                                                        |
| -------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------ |
| Uso de Kafka               | Permite comunicação assíncrona e escalável entre serviços | Introduz complexidade operacional e necessidade de observabilidade |
| Autenticação JWT com RS256 | Segurança reforçada e validação distribuída               | Gerenciamento de chaves requer cuidado                             |
| Prisma ORM                 | Migrações fáceis e tipagem forte                          | Menos flexível para queries complexas                              |
| Next.js                    | SSR e melhor SEO                                          | Maior custo do servidor                                            |
