-- Create application databases
CREATE DATABASE users_db OWNER users_user;

CREATE DATABASE tasks_db OWNER tasks_user;

CREATE DATABASE notifications_db OWNER notifications_user;



-- Create shadow databases for Prisma
CREATE DATABASE users_shadow_db OWNER users_user;

CREATE DATABASE tasks_shadow_db OWNER tasks_user;

CREATE DATABASE notifications_shadow_db OWNER notifications_user;



-- Restrict access to application databases
REVOKE ALL ON DATABASE users_db FROM PUBLIC;

REVOKE ALL ON DATABASE tasks_db FROM PUBLIC;

REVOKE ALL ON DATABASE notifications_db FROM PUBLIC;



-- Restrict access to shadow databases
REVOKE ALL ON DATABASE users_shadow_db FROM PUBLIC;

REVOKE ALL ON DATABASE tasks_shadow_db FROM PUBLIC;

REVOKE ALL ON DATABASE notifications_shadow_db FROM PUBLIC;



-- Restrict access to default databases
REVOKE CONNECT ON DATABASE postgres FROM PUBLIC;

REVOKE CONNECT ON DATABASE template1 FROM PUBLIC;