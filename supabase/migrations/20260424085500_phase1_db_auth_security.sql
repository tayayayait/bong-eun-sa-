-- Phase 1: DB/Auth/Security baseline
-- 1) Role model expansion
-- 2) Audit log foundation
-- 3) PII encrypted columns + retention metadata

-- ============ ROLE ENUM EXPANSION ============
-- PostgreSQL does not allow a newly added enum value to be used until the
-- transaction commits, so the data migration and role-aware runtime changes
-- are intentionally split into the next migration file.
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'super_admin';
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'content_manager';
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'analyst';
