# Database Schema

## Core Tables
- users(id, email, password_hash, role_id, created_at)
- roles(id, name)
- wallets(id, user_id, address, chain_id, created_at)
- transactions(id, wallet_id, hash, status, amount, created_at)
- assets(id, user_id, type, contract_address, metadata_uri)
- activity_logs(id, user_id, action, metadata, created_at)
- notifications(id, user_id, message, read_at, created_at)

## Relationships
- users.role_id -> roles.id
- wallets.user_id -> users.id
- transactions.wallet_id -> wallets.id
- assets.user_id -> users.id
- activity_logs.user_id -> users.id
- notifications.user_id -> users.id
