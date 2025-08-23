# Cloud Café

Small SaaS backend to learn AWS the right way.

## Architecture (short)
- API Gateway HTTP API → Lambda (menu, orders-api, orders-worker)
- DynamoDB (Menu, Orders) on-demand + PITR
- SQS orders-queue + DLQ; EventBridge for lifecycle events (later)
- CDK for IaC; CodePipeline or GitHub Actions for CI/CD
- CloudWatch logs/metrics/alarms; dashboards; WAF/Config/Security Hub later


## Conventions
- Tags: app=cloud-cafe, env=<dev|staging|prod>, owner=<you>, cost-center=training
- Names: ${app}-${env}-${component}
- SSM prefix: /cloud-cafe/<env>/...


## Next
- Day 3: deploy `menu` Lambda + HTTP API `/menu` with alias `prod` and canary deploys.
