#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE DATABASE user_service;
    CREATE DATABASE vehicle_service;
    CREATE DATABASE booking_service;
    CREATE DATABASE rating_service;
EOSQL
