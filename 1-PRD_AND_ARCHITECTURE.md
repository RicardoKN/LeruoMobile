# Project: Rent-A-Ride B2C Platform

## 1. Product Overview
A B2C mobile application connecting customers directly with car rental companies. 
**Core USP:** A dual-sided visibility and rating engine. Unlike standard rental apps, car owners/companies can rate and review customers after a rental period. This generates a "Customer Trust Score," building relationship transparency and significantly reducing malicious intent, theft, and vehicle abuse.

## 2. Target Audience & Roles
*   **Customers:** Search for available cars, book rides, build their trust score to unlock better rates or premium inventory.
*   **Rental Companies (Providers):** List fleet inventory, approve/reject bookings based on customer trust scores, leave mandatory post-trip reviews.

## 3. High-Level Architecture
*   **Frontend:** React Native (Expo) targeting iOS and Android.
*   **Backend:** NestJS Monorepo structured as microservices.
*   **Orchestration:** Docker Compose for local environments. Containerized deployment.
*   **Communication:** 
    *   Client -> API Gateway (REST/GraphQL via HTTP)
    *   API Gateway -> Microservices (TCP or Redis Pub/Sub)
*   **Database:** PostgreSQL (one logical database per service to ensure loose coupling).

## 4. AI Agent Instructions
*   Strictly separate business logic from transport layers.
*   Implement clean architecture principles within each NestJS service.
*   Ensure DTOs are strictly validated at the API Gateway level before messages are passed to internal microservices.