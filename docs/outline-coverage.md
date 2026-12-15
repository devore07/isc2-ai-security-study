# Exam outline coverage checklist

Source: ISC2 AI Security Pilot Exam Outline, effective 2026-10-26
(official PDF linked from https://www.isc2.org/new-ai-certification).
Topic labels below are condensed; see the official outline for exact wording.

Format: 160 multiple-choice items, 3 hours, English, Pearson Professional Centers. Linear (no skipping back). Passing score not published.

| Domain | Weight | Items (of 160) |
|---|---|---|
| 1 AI Concepts & Security Fundamentals | 10% | 16 |
| 2 AI Governance, Ethics, Risk & Compliance | 17% | 27 |
| 3 AI Data Management, Privacy & Model Security | 19% | 30 |
| 4 Secure AI Architecture, Engineering & IAM | 18% | 29 |
| 5 Secure AI Operations & Incident Response | 19% | 31 |
| 6 AI Threats, Testing & Lifecycle Management | 17% | 27 |

## Domain 1
- 1.1 Core AI/ML foundations: AI types & ecosystem; ML paradigms; deep learning & evolutionary computation; CNN/RNN/transformers; AI hardware (GPU, TPU, memory)
- 1.2 GenAI & modern architectures: multimodal models; prompt engineering; RAG; fine-tuning (LoRA, PEFT); agents & agentic AI (A2A, session persistence, memory); NLP building blocks; embeddings & context windows; token management; vector databases
- 1.3 Limitations & performance: hallucination, non-determinism, uncertainty; model/data/behavioral drift; model collapse; evaluation metrics & benchmarks; HITL vs automated execution
- 1.4 Data management & privacy: structured vs unstructured; data lifecycle stages; data quality; provenance; tokenization, k-anonymity, masking, synthetic data
- 1.5 Security fundamentals & threats: Zero Trust in AI; prompt injection, jailbreaking, evasion, exfiltration; model inversion & poisoning; OWASP / NIST / MITRE ATLAS
- 1.6 Controls & principles: LLM guardrails (I/O validation, toxicity detection); responsible AI principles; model verification; isolation of AI environments
- 1.7 Solutions & use cases: business workflows & software development; industry use cases (healthcare, finance, law enforcement); AI for SecOps

## Domain 2
- 2.1 Governance, frameworks, policies: EU AI Act, NIST AI RMF, ISO/IEC 42001, GDPR; AI vs IT governance; policies/standards/procedures; AI use-case inventory; roles (CAIO, AI champions, AI ethics officer)
- 2.2 Responsible AI & ethics: core principles; bias mitigation & fairness across protected groups; transparency & explainability; systemic/sustainability/societal tradeoffs
- 2.3 Risk management: AI risk quantification & mapping; impact assessments (algorithmic risk, blast radius, autonomous actions); use-case risk tiers; risk treatments; reassessment triggers
- 2.4 Privacy, protection & IP: PII/PHI/financial/export-controlled data; IP, copyright & fair use of training data; data derivation & regulatory contamination; retention & deletion; consent & public data
- 2.5 Third-party & supply chain: due diligence; procurement, security SLAs, incident notification rights; SBOM/AIBOM; shared responsibility; TEEs & confidential computing
- 2.6 Accountability, oversight, auditing: HITL vs HOTL; intervention/override/sign-off authority; shadow AI; governance artifacts; synthetic content & deepfake labeling; internal/external audits
- 2.7 Education & awareness: skills assessments & gap analysis; role-based training; training effectiveness metrics & risk-aware culture

## Domain 3
- 3.1 Data governance & lineage: owner/steward/controller; sovereignty & residency; classification, tagging, sensitive data impact assessments; provenance & lineage (real vs synthetic); chain of custody; AI data lifecycle
- 3.2 Privacy & compliance controls: privacy by design (consent, purpose limitation, minimization); tokenization, anonymization, differential privacy, masking, noise injection; GDPR/HIPAA/PCI DSS; AI privacy challenges (bias, right to erasure)
- 3.3 Training data security: integrity; poisoning, backdoors, extraction; label tampering & malicious datasets; dataset versioning; recursive training & synthetic data trust
- 3.4 Crypto & data protection: DSPM; DLP & semantic filtering; encryption at rest/in transit/in use; key lifecycle (KMS, BYOK, rotation); purpose-based access (agentic data catalogs); media sanitization (crypto erase, micro-shredding)
- 3.5 Model lifecycle governance: ownership, risk classification, approvals; model cards & registries; deployment pipeline security; I/O sanitization, updates, rollback; drift/bias/anomaly monitoring; privacy-preserving audit trails
- 3.6 Model CIA: weights/IP confidentiality; extraction prevention; watermarking & fingerprinting; signing, hashing, versioning; rate limits, quotas, graceful degradation
- 3.7 Data & model supply chain: third-party/open/public dataset risk; vendor provenance verification; foundation & pre-trained model risks

## Domain 4
- 4.1 Secure design: ZT, DiD, privacy by design, secure defaults; threat modeling RAG/vector DB/inference; latency vs explainability vs cost; build vs buy; secure tool/API/plugin integration (MCP, A2A)
- 4.2 Infrastructure: hardening cloud/on-prem/hybrid; isolation & sandboxing; rate limiting & compute throttling; isolated accelerators; physical & environmental security
- 4.3 MLOps/LLMOps pipelines: secure CI/CD, packaging, containers; ingestion integrity & confidentiality; fine-tuning lineage; validation gates; data unlearning
- 4.4 Guardrails & controls: prompt sanitization, content filtering, context boundary validation; harness/orchestration guardrails for autonomy; functional/performance/load testing; stress & exception testing
- 4.5 Identification & authentication: human vs non-human identities; non-repudiation; M2M auth & API tokens; federation, MFA, SSO; secrets & keys
- 4.6 Authorization: PoLP & SoD for models and agents; RBAC/ABAC/PBAC & JIT; execution boundaries & API scopes; excessive agency, over-delegation, agent lateral movement
- 4.7 Identity lifecycle: AI identity inventories; provisioning/deprovisioning; access reviews & ISPM; token accounting, rate limits, session time-outs

## Domain 5
- 5.1 SecOps readiness: PoLP & SoD in operations; model/data owner roles; release requirements (override baselines, reject-rate thresholds); playbooks, runbooks, tabletops; config management & drift
- 5.2 Telemetry: prompts, completions, embeddings, tool calls, API traffic; SIEM/SOAR/threat intel correlation; log integrity & evidence; privacy-preserving masking; real-time behavior/drift/agent monitoring
- 5.3 Runtime detection: input/prompt/retrieval/output/resource detection; access & agency misuse; secret exposure & tool anomalies; asset & pipeline integrity; UEBA, automated triage, threat hunting
- 5.4 Vulnerability & posture: model vulnerability/exposure registers; context-based prioritization; patching pipelines & OSS dependencies; compensating controls for legacy models; posture metrics
- 5.5 Response & containment: AI triage taxonomy; multi-disciplinary escalation; rollback, endpoint isolation, rate limiting; pipeline suspension & agent termination; preserving model states, weights, configs, dataset snapshots
- 5.6 Investigation & forensics: kill chain reconstruction; RCA & timelines; attribution; eradication (sanitize data, retrain, patch); safety regression testing before reintroduction
- 5.7 Recovery & BC: trusted rollback, clean checkpoints, vector-store recovery; circuit breakers & kill switches; BC/DR & dependency mapping; post-incident reviews & TTP register; secure decommissioning (unlearning, termination)

## Domain 6
- 6.1 Threat modeling & intel: STRIDE, PASTA, MAESTRO; threat actors & insiders (human/non-human); evasion, poisoning, extraction, inversion, backdoors; GenAI/RAG/agentic/multimodal threats; compute & token exhaustion
- 6.2 AIDLC & change management: security across ML pipeline & CI/CD; environment separation, PoLP, secure APIs; model/dataset/retrieval versioning; canary rollouts & rollback
- 6.3 Supply chain & procurement: vendor risk, certifications, assessment reports; acquisition, data ownership, licensing, legal; hashing & signatures for provenance; AIBOM (hardware, software, data)
- 6.4 Testing & red teaming: scope, objectives, scenarios; adversarial testing of GenAI/RAG/agents; red-team methodologies; AI-assisted testing tools
- 6.5 Findings: triage (severity, exploitability, reproducibility, impact); vulnerability vs model limitation; mapping to MITRE ATLAS & OWASP LLM Top 10; evidence & repro steps; stakeholder communication
- 6.6 Mitigations: adversarial training, provenance tracking, data validation; filtering, sandboxing, rate limiting, watermarking; risk-based prioritization; regression validation; residual risk monitoring
