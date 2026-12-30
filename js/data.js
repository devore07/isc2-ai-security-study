// ISC2 AI Security study site: content assembly.
// Question content lives in js/questions/domain1.js ... domain6.js.

const DOMAIN_INFO = {
    "domain1": {
        "name": "Domain 1: AI Concepts & Security Fundamentals",
        "weight": 10
    },
    "domain2": {
        "name": "Domain 2: AI Governance, Ethics, Risk & Compliance",
        "weight": 17
    },
    "domain3": {
        "name": "Domain 3: AI Data Management, Privacy & Model Security",
        "weight": 19
    },
    "domain4": {
        "name": "Domain 4: Secure AI Architecture, Engineering & IAM",
        "weight": 18
    },
    "domain5": {
        "name": "Domain 5: Secure AI Operations & Incident Response",
        "weight": 19
    },
    "domain6": {
        "name": "Domain 6: AI Threats, Testing & Lifecycle Management",
        "weight": 17
    }
};

const knowledgeChecks = {};
const quizData = {};
const examBank = {};
const flashcards = {};
const scenarioQuestions = [];

Object.keys(DOMAIN_INFO).forEach(d => {
    const src = (window.STUDY_DATA && window.STUDY_DATA[d]) || {};
    knowledgeChecks[d] = src.knowledgeChecks || [];
    quizData[d] = { ...DOMAIN_INFO[d], questions: src.quiz || [] };
    examBank[d] = src.exam || [];
    flashcards[d] = src.flashcards || [];
    scenarioQuestions.push(...(src.scenarios || []));
});

// ============ GLOSSARY ============
const glossary = [
    {
        "term": "Adversarial Example",
        "definition": "Input designed to cause AI model to make specific, predictable mistakes"
    },
    {
        "term": "Agent Card (A2A)",
        "definition": "JSON metadata an A2A agent publishes, conventionally at /.well-known/agent-card.json, describing its skills, endpoint and supported security schemes. It may be digitally signed (JWS)."
    },
    {
        "term": "Agent Harness",
        "definition": "The deterministic code around a model that defines available tools, validates arguments, enforces budgets and approvals, and brokers credentials. It is the main place to enforce guardrails for autonomous behavior."
    },
    {
        "term": "Agent Termination",
        "definition": "Stopping an AI agent's runtime and revoking its credentials, tokens and queued tasks so that it cannot continue acting."
    },
    {
        "term": "Agent2Agent (A2A)",
        "definition": "An open protocol that lets agents from different vendors discover each other through Agent Cards and exchange tasks, messages and artifacts over standard web transports."
    },
    {
        "term": "Agentic AI",
        "definition": "AI systems in which a model plans, calls tools and acts toward goals with some autonomy, often with memory and session persistence"
    },
    {
        "term": "AI Attack Adaptation",
        "definition": "ATLAS tactic (formerly AI Attack Staging, originally ML Attack Staging) in which adversaries turn capabilities into attack-ready outputs, such as proxy models, adversarial data and attack verification."
    },
    {
        "term": "AI Management System (AIMS)",
        "definition": "The policies, processes and controls an organization uses to govern AI responsibly. ISO/IEC 42001:2023 sets the certifiable requirements."
    },
    {
        "term": "AI Red Teaming",
        "definition": "Structured, goal-driven adversarial testing of a deployed AI system that emulates real threat actors to find exploitable failures."
    },
    {
        "term": "AI Targeted Cloaking",
        "definition": "ATLAS technique (added 2026) in which adversaries serve malicious content only to AI clients and show benign content to humans and scanners."
    },
    {
        "term": "AI Telemetry",
        "definition": "Security-relevant data from AI systems: prompts, completions, embeddings and retrieval events, tool calls and API traffic."
    },
    {
        "term": "AI Triage Taxonomy",
        "definition": "A classification of AI incidents by type, such as prompt injection, jailbreaking, data poisoning and model theft, that drives the containment path."
    },
    {
        "term": "AI use-case inventory",
        "definition": "A central register of AI systems and use cases, recording owner, purpose, model, data, risk tier and approval status. It underpins risk tiering, audits and incident response."
    },
    {
        "term": "AIBOM",
        "definition": "AI Bill of Materials: an inventory of an AI system's models, datasets, software and hardware dependencies, with versions, hashes, provenance and licenses."
    },
    {
        "term": "AIDLC",
        "definition": "AI Development Lifecycle - structured phases for AI system development with security gates at each stage"
    },
    {
        "term": "Automation bias",
        "definition": "The tendency to over-trust automated outputs, which turns human review into rubber-stamping."
    },
    {
        "term": "Backdoor Attack",
        "definition": "Poisoning that plants a hidden trigger. The model behaves normally unless the trigger is present."
    },
    {
        "term": "Blast radius",
        "definition": "How far the harm from an AI failure or compromise can spread, given the system's access, connected tools, data and users."
    },
    {
        "term": "C2PA",
        "definition": "Coalition for Content Provenance and Authenticity - standards for digital content verification"
    },
    {
        "term": "Canary Deployment",
        "definition": "Releasing a new model version to a small subset of real traffic and comparing its metrics with the baseline before wider rollout."
    },
    {
        "term": "Chain of Custody",
        "definition": "A tamper-evident record of every holder, transfer and change for a dataset or model artifact, supporting integrity and evidentiary use."
    },
    {
        "term": "Chief AI Officer (CAIO)",
        "definition": "The executive accountable for an organization's AI strategy, risk posture and governance program."
    },
    {
        "term": "Circuit Breaker",
        "definition": "An automatic control that trips on defined thresholds (errors, cost, action volume) and routes an AI service or agent to a safe fallback."
    },
    {
        "term": "Clean-Label Poisoning",
        "definition": "A poisoning attack using correctly labeled but crafted samples, which evades label audits."
    },
    {
        "term": "Compensating Control",
        "definition": "An alternative safeguard (for example, filtering, isolation, rate limiting or human review) used when a model cannot be patched or replaced."
    },
    {
        "term": "Concept Drift",
        "definition": "Change over time in the relationship between model inputs and the correct output, which degrades performance even when inputs look similar"
    },
    {
        "term": "Confidential computing",
        "definition": "Protecting data in use by computing inside a hardware-based, attested Trusted Execution Environment (TEE)."
    },
    {
        "term": "Configuration Drift",
        "definition": "A difference between the running configuration of an AI system (prompts, guardrails, tool permissions, model version) and its approved baseline."
    },
    {
        "term": "Confused Deputy",
        "definition": "A privileged component tricked into using its own authority on behalf of a less-privileged caller, for example an agent using its broad service permissions to fetch data the user may not see."
    },
    {
        "term": "Context Boundary Validation",
        "definition": "Controls that keep trusted instructions separate from untrusted context (retrieved documents, tool outputs, files) and check that injected context belongs to the requesting user."
    },
    {
        "term": "Context Window",
        "definition": "Maximum number of tokens a model can handle in one request, including prompt, retrieved context, history and generated output"
    },
    {
        "term": "Cryptographic Erase",
        "definition": "A sanitization method that renders encrypted data unrecoverable by destroying the encryption keys. NIST SP 800-88 Rev. 2 treats it as a purge technique when its preconditions are met."
    },
    {
        "term": "Data Controller",
        "definition": "Under the GDPR, the party that determines the purposes and means of processing personal data and is accountable for compliance."
    },
    {
        "term": "Data Custodian",
        "definition": "Role, usually IT or platform operations, that implements and operates technical safeguards (storage, encryption, backup, access enforcement) for data defined by the owner."
    },
    {
        "term": "Data Drift",
        "definition": "Change in input data distribution from training data"
    },
    {
        "term": "Data Lineage",
        "definition": "A record of the transformations, movements and downstream uses of data, linking dataset versions to the model versions trained on them."
    },
    {
        "term": "Data Poisoning",
        "definition": "Injecting malicious data into training sets to manipulate model behavior"
    },
    {
        "term": "Data Provenance",
        "definition": "A record of where data originated (source, licence, collection method, consent) and, for synthetic data, how it was generated."
    },
    {
        "term": "Data Residency",
        "definition": "The physical or geographic location where data is stored or processed."
    },
    {
        "term": "Data Sovereignty",
        "definition": "The principle that data is subject to the laws of the jurisdiction that governs where it is held, or that governs the provider holding it."
    },
    {
        "term": "Data Steward",
        "definition": "Role responsible for day-to-day data governance (quality rules, metadata, definitions and lineage), carrying out the data owner's policy."
    },
    {
        "term": "Data Unlearning",
        "definition": "Removing influence of specific training data from a model"
    },
    {
        "term": "Defense in Depth",
        "definition": "Multiple overlapping security layers for comprehensive protection"
    },
    {
        "term": "Differential Privacy",
        "definition": "A mathematical privacy guarantee achieved by adding calibrated noise so that any individual's data has a bounded effect on outputs. Strength is set by ε; smaller ε means stronger privacy (NIST SP 800-226)."
    },
    {
        "term": "DPIA",
        "definition": "Data Protection Impact Assessment: the GDPR Art. 35 assessment required before processing likely to result in high risk to individuals."
    },
    {
        "term": "DSPM",
        "definition": "Data Security Posture Management: continuous discovery, classification and exposure assessment of data stores across cloud and AI environments."
    },
    {
        "term": "Embedding",
        "definition": "Dense numeric vector representing meaning; not anonymized, because inversion can partly reconstruct the source"
    },
    {
        "term": "EU AI Act",
        "definition": "Regulation (EU) 2024/1689, amended by Regulation (EU) 2026/1744. Binding, risk-based EU law with prohibited, high-risk, transparency and minimal tiers, plus separate rules for general-purpose AI models."
    },
    {
        "term": "Evasion Attack",
        "definition": "Crafting inputs at inference time so that a trained model produces an incorrect output."
    },
    {
        "term": "Exception record",
        "definition": "A governance artifact documenting an approved deviation from policy: the risk, compensating controls, the named approver and an expiry date."
    },
    {
        "term": "Excessive Agency",
        "definition": "An OWASP Top 10 for LLM Applications risk: an LLM-based system has more functionality, permissions or autonomy than its task needs, so manipulated output can cause damaging actions."
    },
    {
        "term": "Fail Secure",
        "definition": "On failure, default to closed/safe state rather than open/permissive"
    },
    {
        "term": "Fine-tuning",
        "definition": "Adapting pre-trained model to specific task through additional training"
    },
    {
        "term": "Four-fifths rule",
        "definition": "A US adverse-impact screen: a group's selection rate below 80% of the highest group's rate suggests potential disparate impact that needs investigating."
    },
    {
        "term": "Fundamental Rights Impact Assessment (FRIA)",
        "definition": "An EU AI Act Article 27 assessment that certain deployers of high-risk systems (public bodies, public-service providers, and credit-scoring and life or health insurance deployers) must complete before use."
    },
    {
        "term": "GPAI",
        "definition": "General Purpose AI - models with broad capabilities, subject to EU AI Act rules"
    },
    {
        "term": "GPAI model with systemic risk",
        "definition": "A general-purpose AI model with high-impact capabilities, presumed when training compute exceeds 10^25 FLOPs. It carries extra duties such as adversarial testing and serious incident reporting."
    },
    {
        "term": "Hallucination (Confabulation)",
        "definition": "Fluent, confident model output that is false or fabricated; NIST AI 600-1 uses the term confabulation"
    },
    {
        "term": "Human Override Baseline",
        "definition": "The expected rate at which humans override or correct an AI system's outputs, set as a release requirement; significant deviations trigger investigation."
    },
    {
        "term": "Human-in-the-Loop (HITL)",
        "definition": "Operating mode in which a person must approve an AI action before it is executed"
    },
    {
        "term": "Human-on-the-loop (HOTL)",
        "definition": "An oversight model where the AI acts on its own while a human monitors and can intervene or stop it. Contrast with human-in-the-loop (HITL), where a human approves each decision."
    },
    {
        "term": "Inference",
        "definition": "Using trained model to make predictions on new data"
    },
    {
        "term": "ISO/IEC 42001",
        "definition": "International standard for AI Management Systems - 38 controls, certifiable"
    },
    {
        "term": "ISPM (Identity Security Posture Management)",
        "definition": "Continuous assessment of identity configurations and permissions across IdPs, cloud and SaaS to find and prioritize risks such as dormant, orphaned or over-privileged identities."
    },
    {
        "term": "Jailbreaking",
        "definition": "Crafting inputs that get a model to bypass its safety policy and produce content or actions it should refuse."
    },
    {
        "term": "Just-in-Time (JIT) Access",
        "definition": "Time-bound privilege granted on request and approval, then revoked automatically. It removes standing privilege for administrators and agents."
    },
    {
        "term": "k-Anonymity",
        "definition": "Privacy model in which each released record is indistinguishable from at least k-1 others on its quasi-identifiers"
    },
    {
        "term": "Kill Chain Reconstruction",
        "definition": "Tracing an AI attack from entry to impact to identify every affected data source, training run, model version and action."
    },
    {
        "term": "Kill Switch",
        "definition": "A deliberate, often manual mechanism, with defined authority and criteria, to stop an AI system or agent entirely."
    },
    {
        "term": "Lineage Tracking",
        "definition": "Recording which data versions, base model, code, parameters and approvals produced each model version. It enables impact analysis and targeted unlearning."
    },
    {
        "term": "LLM",
        "definition": "Large Language Model - AI trained on vast text to understand and generate language"
    },
    {
        "term": "Local Differential Privacy",
        "definition": "A differential privacy model in which each user's device adds noise before data is sent, so the collector never sees raw values."
    },
    {
        "term": "LoRA",
        "definition": "Low-Rank Adaptation: parameter-efficient fine-tuning that freezes base weights and trains small low-rank adapter matrices"
    },
    {
        "term": "Machine Unlearning",
        "definition": "Techniques that remove the influence of specific training data from a model without full retraining, for example after an erasure request. Approximate methods can fail to remove poisoned data, so retrain from clean data in that case."
    },
    {
        "term": "MAESTRO",
        "definition": "Multi-Agent Environment, Security, Threat, Risk, and Outcome: the Cloud Security Alliance's seven-layer threat modeling framework for agentic AI."
    },
    {
        "term": "MCP (Model Context Protocol)",
        "definition": "An open protocol that connects AI applications (hosts and clients) to servers exposing tools, resources and prompts. Remote servers act as OAuth 2.1 resource servers when authorization is used."
    },
    {
        "term": "Membership Inference",
        "definition": "Attack determining if specific data was used in training"
    },
    {
        "term": "MITRE ATLAS",
        "definition": "Adversarial Threat Landscape for AI Systems: MITRE's knowledge base of adversary tactics, techniques and case studies targeting AI systems, modeled on ATT&CK (16 tactics as of the v2026.11 release)."
    },
    {
        "term": "Model Card",
        "definition": "A documentation artifact describing a model's intended uses, out-of-scope uses, evaluation results, limitations and ethical considerations."
    },
    {
        "term": "Model Collapse",
        "definition": "Progressive degradation of models trained recursively on model-generated data, in which distribution tails disappear and errors compound."
    },
    {
        "term": "Model Drift",
        "definition": "Performance degradation as real-world data changes from training data"
    },
    {
        "term": "Model Extraction",
        "definition": "Using systematic queries to replicate a model's behavior or parameters, stealing intellectual property and enabling offline attack development."
    },
    {
        "term": "Model Fingerprinting",
        "definition": "Identifying a model from intrinsic behavioural characteristics, without modifying it, to detect stolen or derived copies."
    },
    {
        "term": "Model Inversion",
        "definition": "Using a model's outputs to reconstruct sensitive features of its training data."
    },
    {
        "term": "Model Limitation",
        "definition": "An inherent shortcoming of a model, such as hallucination, that occurs without an adversary. It is handled through quality and oversight controls rather than as a security vulnerability."
    },
    {
        "term": "Model Signing",
        "definition": "Cryptographically signing model artifacts (for example, with OpenSSF Model Signing over Sigstore) so that consumers can verify integrity and publisher identity before loading."
    },
    {
        "term": "Model Vulnerability and Exposure Register",
        "definition": "An inventory of AI assets with owners, versions, exposed interfaces, connected tools and known weaknesses, used to prioritize and track remediation."
    },
    {
        "term": "MTTD",
        "definition": "Mean Time to Detect - time from incident start to detection"
    },
    {
        "term": "NIST AI RMF",
        "definition": "NIST's voluntary AI Risk Management Framework 1.0 (January 2023). Four functions: GOVERN, MAP, MEASURE, MANAGE. Its Generative AI Profile is NIST AI 600-1."
    },
    {
        "term": "Non-Human Identity (NHI)",
        "definition": "An identity used by software rather than a person: workloads, services, pipelines, tools, API keys and AI agents. NHIs need owners, least privilege and lifecycle management like human accounts."
    },
    {
        "term": "Overfitting",
        "definition": "Model memorizes training data, fails to generalize to new data"
    },
    {
        "term": "OWASP Top 10 for Agentic Applications",
        "definition": "OWASP list of the top risks in autonomous agent systems (ASI01 Agent Goal Hijack through ASI10 Rogue Agents), released December 2025."
    },
    {
        "term": "OWASP Top 10 for LLM Applications",
        "definition": "OWASP GenAI Security Project ranking of the top risks in LLM applications. The current edition is 2026, with Prompt Injection at #1."
    },
    {
        "term": "PASTA",
        "definition": "Process for Attack Simulation and Threat Analysis: a seven-stage, risk-centric threat modeling methodology that runs from business objectives to risk and impact analysis."
    },
    {
        "term": "PBAC (Policy-Based Access Control)",
        "definition": "Authorization decided by centrally managed, often code-defined policies evaluated at runtime by a decision point. It gives consistent, auditable decisions across many apps and agents."
    },
    {
        "term": "PEFT",
        "definition": "Parameter-Efficient Fine-Tuning: family of methods (such as LoRA) that adapt a model by training only a small fraction of parameters"
    },
    {
        "term": "Pipeline Gate",
        "definition": "An automated, enforced checkpoint in an ML pipeline that blocks promotion unless criteria pass, such as data validation, signature verification, evaluation thresholds and independent approval."
    },
    {
        "term": "Pipeline Suspension",
        "definition": "Halting data ingestion, training or fine-tuning pipelines during an incident so that compromised data is not built into new model versions."
    },
    {
        "term": "Point-of-Use Verification",
        "definition": "Checking an artifact's signature and hash immediately before it is loaded or used, to detect tampering after signing. This is a general best practice, not a phrase taken from a specific NIST document."
    },
    {
        "term": "Privacy-Preserving Telemetry Masking",
        "definition": "Masking or consistent tokenization of personal and secret data in AI logs so they can be analyzed without exposing the raw values."
    },
    {
        "term": "Prompt",
        "definition": "Input text given to LLM to guide response generation"
    },
    {
        "term": "Prompt Injection",
        "definition": "Malicious input overriding model instructions (direct or indirect)"
    },
    {
        "term": "Proxy variable",
        "definition": "A feature that correlates with a protected attribute (such as postcode for ethnicity), letting a model reproduce bias even when the attribute is removed."
    },
    {
        "term": "Pseudonymization",
        "definition": "Replacing identifiers so that data cannot be attributed to a person without separately held information. It is still personal data under the GDPR."
    },
    {
        "term": "RAG",
        "definition": "Retrieval-Augmented Generation - enhancing LLM with external knowledge retrieval"
    },
    {
        "term": "Regulatory contamination",
        "definition": "Mixing regulated data into a shared AI asset (model, vector store, dataset), so that the whole asset inherits the strictest obligations that apply."
    },
    {
        "term": "Reinforcement Learning",
        "definition": "Learning through trial and error with rewards"
    },
    {
        "term": "Reject-Rate Threshold",
        "definition": "The expected rate at which guardrails block inputs or outputs. A sharp rise can signal an attack; a sharp drop can signal a disabled or bypassed filter."
    },
    {
        "term": "Residual Risk",
        "definition": "Risk that remains after mitigations are applied. It must be formally accepted by the risk owner and monitored continuously."
    },
    {
        "term": "RFC 8693",
        "definition": "OAuth 2.0 Token Exchange: a client trades a subject token (and optionally an actor token) for a new token, supporting delegation (actor recorded in the 'act' claim) or impersonation. Scope policy is up to the authorization server."
    },
    {
        "term": "Rolling Failure-Rate Trigger",
        "definition": "An alert or automated action that fires when the failure rate over a sliding time window exceeds a set multiple of the baseline."
    },
    {
        "term": "Safety Regression Testing",
        "definition": "Re-running safety and security test suites, plus tests that reproduce the attack, before a fixed model returns to production."
    },
    {
        "term": "Sender-Constrained Token",
        "definition": "An access token bound to a key held by the legitimate client (mTLS per RFC 8705, or DPoP per RFC 9449), so a stolen copy cannot be replayed."
    },
    {
        "term": "Shadow AI",
        "definition": "AI tools or features used without the organization's knowledge or approval, including AI added by default to sanctioned SaaS."
    },
    {
        "term": "SISA",
        "definition": "Sharded, Isolated, Sliced, Aggregated - training method enabling efficient unlearning"
    },
    {
        "term": "Staged Rollout",
        "definition": "Deploy to subset first, detect issues before full deployment"
    },
    {
        "term": "Statement of Applicability (SoA)",
        "definition": "An ISO management-system document that lists each Annex A control, states whether it is applied, and justifies any exclusions."
    },
    {
        "term": "STRIDE",
        "definition": "Threat categories: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. Applied per element of a data-flow diagram."
    },
    {
        "term": "Supervised Learning",
        "definition": "Learning from labeled data with known correct outputs"
    },
    {
        "term": "Token Accounting",
        "definition": "Attribution of model token usage and cost to each user, agent and application. It supports quotas, chargeback and abuse detection."
    },
    {
        "term": "Token Passthrough",
        "definition": "An anti-pattern in which a server accepts a client's token not issued for it and forwards it to downstream APIs. The MCP specification forbids it because it breaks audience binding and enables confused-deputy attacks."
    },
    {
        "term": "Tokenization",
        "definition": "Replacing a sensitive value such as a PAN with a non-sensitive surrogate, with the mapping held in a secured vault. Often used to reduce PCI DSS scope."
    },
    {
        "term": "Transfer Attack",
        "definition": "Adversarial examples from one model working against another"
    },
    {
        "term": "Trusted Model Rollback",
        "definition": "Restoring a model version whose hash and signature match the registry record and that predates the compromise window."
    },
    {
        "term": "TTP Register",
        "definition": "A record of adversary Tactics, Techniques and Procedures observed in incidents, used to update detections, red-team tests and tabletop scenarios."
    },
    {
        "term": "UEBA",
        "definition": "User and Entity Behavior Analytics: baselining normal behavior of users and non-human entities, including AI agents, and flagging deviations."
    },
    {
        "term": "Unbounded Consumption",
        "definition": "OWASP LLM risk covering uncontrolled resource use: denial of service, runaway cost (denial of wallet) and extraction through unrestricted queries."
    },
    {
        "term": "Unsupervised Learning",
        "definition": "Finding patterns in unlabeled data"
    },
    {
        "term": "Vector Database",
        "definition": "Data store that indexes embeddings for nearest-neighbor similarity search; needs authentication, tenant isolation and permission-aware retrieval"
    },
    {
        "term": "Workload Identity",
        "definition": "Short-lived, automatically issued credentials tied to an attested workload (for example SPIFFE/SPIRE SVIDs or cloud workload identity federation), replacing static secrets."
    },
    {
        "term": "Zero Trust",
        "definition": "Never trust, always verify - validate every request"
    }
];
