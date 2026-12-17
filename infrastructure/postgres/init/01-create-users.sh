#!/bin/sh

(
  set -eu

  : "${USERS_DB_PASSWORD:?USERS_DB_PASSWORD is required}"
  : "${TASKS_DB_PASSWORD:?TASKS_DB_PASSWORD is required}"
  : "${NOTIFICATIONS_DB_PASSWORD:?NOTIFICATIONS_DB_PASSWORD is required}"

  psql \
    --username "$POSTGRES_USER" \
    --dbname "$POSTGRES_DB" \
    -v ON_ERROR_STOP=1 \
    -v users_password="$USERS_DB_PASSWORD" \
    -v tasks_password="$TASKS_DB_PASSWORD" \
    -v notifications_password="$NOTIFICATIONS_DB_PASSWORD" <<'SQL'

    CREATE USER users_user WITH PASSWORD :'users_password';
    CREATE USER tasks_user WITH PASSWORD :'tasks_password';
    CREATE USER notifications_user WITH PASSWORD :'notifications_password';

SQL
)