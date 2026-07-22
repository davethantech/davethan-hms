# Davethan HMS - Admin & Deployment Guide

## 1. Multi-Property Setup
1. Log in as `System Administrator`.
2. Navigate to **Admin Panel** -> **Properties**.
3. Click **Add Property** to configure new hotel locations, set default currency, local tax rules, and timezone.

## 2. Role-Based Access Control (RBAC) Matrix
The system enforces strict permission scopes across 22 granular roles:
- `General Manager`: Full operational, financial, and pricing override permissions.
- `Front Desk`: Reservation management, keycard encoding, folio check-in.
- `Housekeeper`: Room cleaning status updates and Lost & Found logging.
- `Kitchen Staff`: KDS ticket viewing and status advancement.
- `Guest`: Mobile digital key, room service ordering, and invoice review.

## 3. Deployment Steps (Docker & Kubernetes)
```bash
# Build and run locally with Docker Compose
docker-compose up --build -d

# Deploy to Kubernetes
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```
