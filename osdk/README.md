<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-energy-order — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-energy-order-v1`
- **Display Name**: Energy Order Protocol Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `energyOrderProtocolToRepositoryAnchor` -> `gov.RepositoryAnchor`, `energyOrderProtocolToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ClaimEmitter` (PK: `entityId`) — An actor that emits proof-of-work claims about useful flow contributions within the Energy Order Protocol.
- `FlowLegContribution` (PK: `entityId`) — A single leg of flow contribution from a claim emitter, representing ordered useful flow rather than consumed energy.
- `FlowClassBreakdown` (PK: `entityId`) — Aggregated breakdown of flow contributions organized by flow class across all emitters.
- `MioVerificationRecord` (PK: `entityId`) — A verification record produced by the mio verify process (§9), confirming claim validity and producing reward proposals.
- `OrgFlowrateDigest` (PK: `entityId`) — The org-level flowrate digest representing verified useful-flow total, per-leg contributions, per-class breakdown, and advisory moyai reward total.
- `SuiteIntegrityCheck` (PK: `entityId`) — An integrity check record validating conformance of the full Energy Order Protocol suite across all actors.
