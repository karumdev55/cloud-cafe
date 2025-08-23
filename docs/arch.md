# Naming & Tagging
- App tag: `app=cloud-cafe`
- Envs: `env=dev|staging|prod`
- Owner: `owner=<yourname>`
- Cost Center: `cost-center=training`
- Resource names: `${app}-${env}-${component}` e.g., `cloud-cafe-dev-orders-queue`
- SSM Parameter prefix: `/cloud-cafe/<env>/...`