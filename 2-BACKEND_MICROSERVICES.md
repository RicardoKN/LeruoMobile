# Backend Microservices Architecture (NestJS + Docker)

## 1. Repository Structure
Generate a NestJS Monorepo workspace (`nest-cli.json` managed).
```text
/backend
  /apps
    /api-gateway       # Public facing REST API
    /user-service      # Auth, Profiles, KYC
    /vehicle-service   # Fleet management, Availability
    /booking-service   # Reservations, Status lifecycle
    /rating-service    # Bidirectional reviews, Trust Score engine
  /libs
    /shared-dto        # Shared interfaces and DTOs
    /database          # Shared ORM configs (TypeORM or Prisma)