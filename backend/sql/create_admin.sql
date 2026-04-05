CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO users (name, email, password, role)
VALUES (
  'Store Admin',
  'admin@example.com',
  crypt('Admin@123', gen_salt('bf')),
  'admin'
)
ON CONFLICT (email)
DO NOTHING;
