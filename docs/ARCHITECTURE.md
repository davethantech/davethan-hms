# Davethan HMS - Enterprise System Architecture & Design Specification

## Overview
Davethan HMS is a commercial-grade, multi-tenant SaaS Hotel Management System designed to serve global hotel chains, luxury boutique properties, and resort networks. Built using Clean Architecture and Domain-Driven Design (DDD) principles, it provides high availability, enterprise security, and AI-driven operational yield optimization.

---

## 1. Domain-Driven Design (DDD) Bounded Contexts

```
[ Multi-Tenant Core Bounded Context ]
   ├── Authentication & RBAC Service (OAuth2, JWT, MFA)
   ├── Tenant & Property Management Service
   └── Audit Logging & Security Service

[ Front Office & Room Operations Bounded Context ]
   ├── Reservation & Availability Engine (Gantt timeline)
   ├── Front Desk & Express Check-In Service
   └── Housekeeping & Maintenance Work Orders

[ Food & Beverage POS Bounded Context ]
   ├── Restaurant & Bar Touch POS
   └── Kitchen Display System (KDS) Real-time Engine

[ Enterprise Finance & Accounting Bounded Context ]
   ├── Night Audit Automated Runner
   ├── Folio Billing & Payment Gateway (PCI-DSS)
   └── General Ledger & Revenue Reports

[ Davethan AI Intelligence Bounded Context ]
   ├── Dynamic Smart Pricing Engine
   ├── 30-Day RevPAR & Occupancy Forecasting
   └── Natural Language SQL Query Co-Pilot
```

---

## 2. Multi-Tenancy & Data Isolation (Row-Level Security)
Davethan HMS implements shared-database, isolated-schema multi-tenancy enforced via PostgreSQL **Row-Level Security (RLS)** policies. Every database query automatically binds the `tenant_id` session context variable:

```sql
CREATE POLICY tenant_isolation_policy ON properties
    FOR ALL
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID);
```

---

## 3. Technology Stack & Scalability
- **Frontend Layer**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons, Recharts visualizer.
- **Backend & Data Access**: Prisma ORM, PostgreSQL 16, Redis 7 (distributed caching & locks), Elasticsearch (log aggregation).
- **Deployment Platform**: Docker Multi-stage, Kubernetes (HPA autoscaling 3-20 replicas), GitHub Actions CI/CD.
