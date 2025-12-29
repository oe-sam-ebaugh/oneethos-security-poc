# OneEthos Security POC

This repository is a **Proof of Concept** for evaluating security and quality tools for the OneEthos fintech platform.

## Purpose

1. **Socket.dev** - Supply chain security scanning
2. **Cypress** - End-to-end testing for banking flows

## Security Policy

See `socket.yml` for our fintech-tuned security policy that:
- **Blocks** malware, typosquats, and telemetry packages
- **Warns** on install scripts and network access (for manual review)

## Testing

```bash
# Run Cypress tests
npm run cypress:run

# Open Cypress UI
npm run cypress:open
```

## Compliance

This POC demonstrates tools that support:
- ISO 27001 compliance (SBOM generation)
- Supply chain attack prevention
- Automated regression testing

