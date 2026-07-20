# Alquila Madrid

MVP de uma plataforma para encontrar e reservar quartos em Madrid. O projeto nasceu como um **monólito modular**: cada contexto de domínio é isolado e pode ser extraído para um microserviço quando houver necessidade real de escala ou autonomia de equipa.

## Funcionalidades do MVP

- Pesquisa de quartos por bairro, preço máximo e número de hóspedes.
- Consulta de detalhes e disponibilidade.
- Criação de reservas, com prevenção de sobreposição de datas.
- Aplicação móvel Expo/React Native com fluxo de descoberta e reserva.

## Arquitetura

```text
apps/
  api/                         # Adaptadores HTTP, casos de uso e infraestrutura
    src/modules/rooms/
      domain/                  # Entidades e portas (sem Fastify/Postgres)
      application/             # Casos de uso
      infrastructure/          # Repositórios em memória/Postgres
      presentation/            # Rotas HTTP e schemas
  mobile/                      # Cliente Expo / React Native
packages/
  domain/                      # Tipos e regras de domínio partilhadas
```

As dependências fluem para dentro: `presentation` e `infrastructure` dependem de `application` e `domain`; o domínio não conhece HTTP, banco de dados nem React Native. As interfaces de repositório são as portas da arquitetura hexagonal.

### Contextos preparados para evolução

| Contexto | Responsabilidade | Extração futura |
| --- | --- | --- |
| Catálogo | Publicação e busca de quartos | `catalog-service` |
| Reservas | Disponibilidade e criação de reservas | `booking-service` |
| Identidade | Senhorios, inquilinos e autenticação | `identity-service` |
| Pagamentos | Sinais, cobranças e reembolsos | `payments-service` |

## Executar localmente

### Pré-requisitos

- Node.js 20+
- npm 10+
- Docker (opcional, para PostgreSQL)

```bash
npm install
docker compose up -d postgres
npm run dev:api
npm run dev:mobile
```

A API inicia em `http://localhost:3333`; a aplicação mobile pode ser aberta pelo Expo Go. Para os primeiros testes, a API usa o repositório em memória, já com quartos de exemplo em Madrid. A troca para Postgres é feita somente no composition root.

## Qualidade

```bash
npm test
npm run typecheck
```

Os testes cobrem regras do domínio e o caso de uso de reserva, incluindo rejeição de reservas sobrepostas. Antes de produção, adicionar autenticação, autorização por papel, pagamentos, upload de imagens, observabilidade e migrações/integração Postgres.

## Contrato HTTP inicial

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/health` | Estado da API |
| `GET` | `/v1/rooms?neighborhood=Malasaña&maxPrice=950` | Pesquisa quartos |
| `GET` | `/v1/rooms/:id` | Detalhes de um quarto |
| `POST` | `/v1/bookings` | Cria uma reserva |

Exemplo de reserva:

```json
{
  "roomId": "room-1",
  "tenantId": "tenant-1",
  "checkIn": "2026-09-01",
  "checkOut": "2026-12-31"
}
```
