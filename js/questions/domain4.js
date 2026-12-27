// Domain 4: Secure AI Architecture, Engineering & IAM: study content (original, written for this site)
window.STUDY_DATA = window.STUDY_DATA || {};
window.STUDY_DATA.domain4 = {
 "knowledgeChecks": [
  {
   "id": "kc-d4-1",
   "question": "An AI agent acts on behalf of a user and receives a delegated token through OAuth 2.0 Token Exchange (RFC 8693). Following least privilege, what should that token's effective permissions be?",
   "options": [
    {
     "text": "All of the user's permissions, since the user explicitly authorized the agent to act on their behalf for this session",
     "explanation": "Incorrect. This over-grants the agent. A manipulated agent could use every right the user holds, including ones irrelevant to its task."
    },
    {
     "text": "No more than the intersection of the user's rights and the agent's own allowed scopes",
     "explanation": "Correct! The agent then can't exceed what the user may do or what the agent is approved to do. RFC 8693 provides the exchange mechanism, and the authorization server's policy enforces the intersection."
    },
    {
     "text": "All of the agent service's permissions, since the agent is a trusted application",
     "explanation": "Incorrect. This lets the agent reach data the user isn't entitled to, which is a confused deputy."
    },
    {
     "text": "A special elevated agent scope so tasks never fail for lack of permission",
     "explanation": "Incorrect. Elevated agent scopes are excessive agency by design and make any compromised agent highly damaging."
    }
   ],
   "correct": 1
  },
  {
   "id": "kc-d4-2",
   "question": "An LLM application calls a tool API that has started failing. Repeated retries are now overloading it and slowing the whole system. Which resilience pattern BEST stops requests to the failing dependency automatically so the failure doesn't cascade?",
   "options": [
    {
     "text": "Circuit breaker",
     "explanation": "Correct! A circuit breaker opens after a failure threshold, fails fast instead of calling the broken dependency, and periodically lets test requests through to detect recovery. Stress and exception testing should confirm it trips."
    },
    {
     "text": "Rate limiting",
     "explanation": "Incorrect. Rate limiting caps request volume per client but doesn't react to a dependency failing."
    },
    {
     "text": "Load balancing",
     "explanation": "Incorrect. Load balancing spreads traffic across healthy instances but doesn't stop calls when the dependency as a whole is failing."
    },
    {
     "text": "Unlimited retry with backoff",
     "explanation": "Incorrect. Unbounded retries add load to a failing service and can cause the very cascade you want to prevent."
    }
   ],
   "correct": 0
  },
  {
   "id": "kc-d4-3",
   "question": "When threat modeling a RAG application, which content should be treated as untrusted even though the application retrieves it itself?",
   "options": [
    {
     "text": "The system prompt written by the application team",
     "explanation": "Incorrect. The system prompt is trusted instruction under your change control, although it should never hold secrets."
    },
    {
     "text": "The harness code that validates tool arguments",
     "explanation": "Incorrect. The harness is part of your trusted computing base and is where enforcement happens."
    },
    {
     "text": "Documents and web pages returned by the retriever",
     "explanation": "Correct! Retrieved content can carry indirect prompt injection or poisoned data, so it must be isolated from trusted instructions and validated."
    },
    {
     "text": "The policy decision point that authorizes tool calls",
     "explanation": "Incorrect. The PDP is a trusted control component. Its integrity must be protected, but its decisions are what you rely on."
    }
   ],
   "correct": 2
  },
  {
   "id": "kc-d4-4",
   "question": "A newly launched public chatbot is producing a surge in inference costs from a small number of accounts sending very long prompts. Which control is BEST?",
   "options": [
    {
     "text": "Autoscaling GPU capacity and adding a second serving region so that legitimate users see no slowdown",
     "explanation": "Incorrect. Autoscaling keeps the service up but increases the cost the attacker is driving."
    },
    {
     "text": "Per-identity token quotas, input and output length caps, and rate limits",
     "explanation": "Correct! These directly bound the resources each identity can consume, which addresses unbounded consumption (denial of wallet)."
    },
    {
     "text": "Encrypting prompts in transit with TLS 1.3",
     "explanation": "Incorrect. Encryption protects confidentiality, not resource consumption."
    },
    {
     "text": "Adding a system prompt asking users to keep questions short",
     "explanation": "Incorrect. Attackers ignore the prompt. Limits must be enforced by infrastructure."
    }
   ],
   "correct": 1
  },
  {
   "id": "kc-d4-5",
   "question": "An organization wants to be able to honor erasure requests that affect its trained models. What must be in place FIRST?",
   "options": [
    {
     "text": "An approximate machine-unlearning algorithm",
     "explanation": "Incorrect. Unlearning methods are useful but need lineage to know what to remove and from which models."
    },
    {
     "text": "An output filter that blocks personal names",
     "explanation": "Incorrect. Filtering hides symptoms and doesn't remove the data's influence from the model."
    },
    {
     "text": "Lineage tracking that records which data went into which model versions",
     "explanation": "Correct! Without lineage you can't tell which models contain the data, so no unlearning method can be targeted."
    },
    {
     "text": "A retention policy for raw training data",
     "explanation": "Incorrect. Retention limits future storage but doesn't tell you which existing models were trained on the data."
    }
   ],
   "correct": 2
  },
  {
   "id": "kc-d4-6",
   "question": "Which credential approach is BEST for an AI pipeline service authenticating to an internal model registry?",
   "options": [
    {
     "text": "Short-lived, automatically rotated workload credentials bound to the service (for example mTLS or workload identity)",
     "explanation": "Correct! Short-lived, sender-bound credentials tied to the workload are hard to steal and replay, and they need no stored secret."
    },
    {
     "text": "A static API key stored securely in the pipeline's environment variables",
     "explanation": "Incorrect. Even when stored carefully, a static key is long-lived and bearer-only, so a leak can be replayed until someone notices."
    },
    {
     "text": "The pipeline owner's personal SSO account with MFA",
     "explanation": "Incorrect. Human credentials for a workload break attribution and lifecycle, and MFA can't work unattended."
    },
    {
     "text": "Anonymous access restricted to the pipeline's subnet",
     "explanation": "Incorrect. Network location isn't identity, and any workload in that subnet could tamper with models."
    }
   ],
   "correct": 0
  },
  {
   "id": "kc-d4-7",
   "question": "An employee who owned three production AI agents leaves the company. What is the BEST identity lifecycle action?",
   "options": [
    {
     "text": "Disable only the employee's human account, since the agents have their own identities",
     "explanation": "Incorrect. The agents keep running with no accountable owner, and they may hold secrets the employee knew."
    },
    {
     "text": "Delete the agents immediately without checking dependencies",
     "explanation": "Incorrect. This may break production processes. Ownership transfer or a controlled shutdown is better."
    },
    {
     "text": "Leave the agents running unchanged and address their ownership at the next annual access review, since their credentials are still valid and nothing has broken",
     "explanation": "Incorrect. That leaves orphaned privileged identities for months."
    },
    {
     "text": "Reassign the agents to a new accountable owner or disable them, and review and rotate their credentials as part of the leaver process",
     "explanation": "Correct! Non-human identities need lifecycle events tied to their owners, so agents don't become orphaned identities with live credentials."
    }
   ],
   "correct": 3
  }
 ],
 "quiz": [
  {
   "question": "An organization lets its LLM agent call internal HR and finance APIs. Which design BEST applies Zero Trust to these calls?",
   "options": [
    "Authenticate and authorize every tool call based on the agent's identity, the delegating user and context",
    "Allow calls that originate inside the corporate VPC, because the user's VPN login with MFA has already established that the network session is trusted",
    "Require TLS on every connection between the agent and the internal APIs so the traffic cannot be read",
    "Place the agent in a DMZ segment and log all calls it makes to internal systems for later review"
   ],
   "correct": 0,
   "explanation": "Zero Trust (NIST SP 800-207) removes implicit trust based on network location and makes a policy decision for every request based on identity and context. Network location (VPC or VPN) is exactly the implicit trust ZT rejects. TLS protects confidentiality but does not authorize anything. A DMZ plus logging is segmentation and detection, not per-request authorization.",
   "subtopic": "4.1"
  },
  {
   "question": "A product team says its new prompt-injection classifier blocks 99% of test attacks, so the support agent can now be given write access to the CRM without other changes. What is the BEST response?",
   "options": [
    "Approve the change, since a 99% block rate on a representative test set is a strong residual-risk position that most risk owners would reasonably accept",
    "Replace the classifier with a stricter system prompt that tells the model never to follow embedded instructions",
    "Keep least-privilege permissions and human approval for high-impact writes, since no single control reliably stops injection",
    "Fine-tune the base model on injection examples so it learns to ignore instructions hidden in data"
   ],
   "correct": 2,
   "explanation": "Defense-in-depth assumes each layer will sometimes fail. Injection classifiers are bypassable, so the impact must still be limited by privilege and approval. Accepting the 99% figure ignores the adaptive attackers the test set doesn't cover. A system prompt is a weaker layer than the classifier, and fine-tuning helps but is not a reliable boundary either.",
   "subtopic": "4.1"
  },
  {
   "question": "An HR assistant will index employee records into a vector database for RAG. Which design choice BEST reflects privacy-by-design?",
   "options": [
    "Add an output filter that detects and masks national ID numbers, salaries and home addresses before responses are shown to users",
    "Publish an updated privacy notice explaining that the assistant uses employee records",
    "Encrypt the vector database at rest using customer-managed keys",
    "Minimize and redact personal fields before embedding, and filter retrieval by each requester's entitlements"
   ],
   "correct": 3,
   "explanation": "Privacy-by-design builds minimization and access limits into the architecture, before data is exposed. Output masking is a late, partial safety net. A notice supports transparency but changes nothing technically. Encryption at rest protects against storage theft, not against the assistant retrieving data for the wrong person.",
   "subtopic": "4.1"
  },
  {
   "question": "In a multi-tenant SaaS product, tenant A's questions to the RAG assistant sometimes return snippets of tenant B's documents. What is the MOST likely architectural root cause?",
   "options": [
    "Retrieval from the shared vector index is not filtered by tenant or by the caller's entitlements",
    "The embedding model's dimensionality is too low to separate the two tenants' documents",
    "Tenant A's users are performing prompt injection to override the system prompt",
    "The vector database does not encrypt stored embeddings at rest"
   ],
   "correct": 0,
   "explanation": "Cross-tenant leakage in RAG almost always comes from missing namespace isolation or metadata filtering at retrieval time. Embedding quality affects relevance, not authorization. Injection might be used deliberately, but the leak happens even with normal queries. Encryption at rest doesn't control who the retriever returns data to.",
   "subtopic": "4.1"
  },
  {
   "question": "A bank must choose between an interpretable credit-scoring model and a deep ensemble that is 2% more accurate but opaque. Applicants have a legal right to an explanation of adverse decisions. Which factor should MOST drive the decision?",
   "options": [
    "The inference latency of each model under expected application volume",
    "The GPU cost of training and serving the ensemble at production scale, compared with the cost of the simpler interpretable model",
    "The obligation to explain individual decisions, given the use case's regulatory and fairness risk",
    "Which model the data science team has more experience maintaining"
   ],
   "correct": 2,
   "explanation": "Architectural trade-offs among latency, explainability and cost should follow the risk and obligations of the use case. Here a legal explanation requirement dominates. Latency and cost are real but secondary for a low-volume, high-impact decision. Team familiarity is an operational factor, not a risk driver.",
   "subtopic": "4.1"
  },
  {
   "question": "A law firm is considering a hosted LLM API to summarize privileged client documents. What should be confirmed FIRST?",
   "options": [
    "Published benchmark scores of the hosted model on legal summarization tasks",
    "The per-token price compared with the total cost of self-hosting an equivalent open-weight model on the firm's own GPUs",
    "Contract terms covering whether prompts are used for training, retention periods and data residency",
    "Which programming languages the provider's SDK supports"
   ],
   "correct": 2,
   "explanation": "In a buy (hosted) decision, data leaves your boundary, so the first gate is whether the provider's data-handling terms are acceptable for privileged data. Quality, price and SDK support matter only once the data can lawfully and safely be sent.",
   "subtopic": "4.1"
  },
  {
   "question": "Under the MCP authorization specification, what must a remote MCP server do with an access token it receives from an MCP client?",
   "options": [
    "Validate that the token was issued for that server as its audience, and never pass it through to other services",
    "Forward the token unchanged to downstream APIs so that each of those APIs can make its own authorization decision about the end user",
    "Accept any token signed by the corporate identity provider, whatever audience it was issued for",
    "Accept the token in the URL query string when the client cannot set an Authorization header"
   ],
   "correct": 0,
   "explanation": "The MCP authorization spec makes the server an OAuth resource server that must check the token's audience (RFC 8707), and it forbids accepting or transiting other tokens. Forwarding the token is token passthrough, which creates confused-deputy risk. Ignoring the audience defeats token binding. Tokens must not be placed in query strings.",
   "subtopic": "4.1"
  },
  {
   "question": "A cloud provider offers a shared GPU pool for fine-tuning on patient data. Which concern is MOST specific to shared accelerators?",
   "options": [
    "Higher network latency between the GPU pool and the object storage holding the data",
    "Vendor lock-in caused by provider-specific GPU drivers and libraries",
    "Leftover data in GPU memory, or side channels, exposing one tenant's data to the next workload",
    "Licensing restrictions on the CUDA toolkit for commercial healthcare use"
   ],
   "correct": 2,
   "explanation": "Accelerator memory is not always cleared between jobs, and shared hardware can leak through side channels. That is why the outline calls for isolated accelerator capacity for sensitive workloads. Latency, lock-in and licensing are business concerns, not cross-tenant confidentiality risks.",
   "subtopic": "4.2"
  },
  {
   "question": "What is the PRIMARY security purpose of segmenting training, inference and data-storage environments into separate networks and accounts?",
   "options": [
    "To increase throughput by keeping training traffic off the inference network",
    "To make compliance reporting simpler by grouping assets by function",
    "To reduce cloud egress charges between environments",
    "To limit blast radius and lateral movement if one environment is compromised"
   ],
   "correct": 3,
   "explanation": "Segmentation's security value is containment: an attacker who compromises the public inference endpoint should not reach training data or the model registry. Performance, reporting and cost may also improve, but they are side effects, not the primary security purpose.",
   "subtopic": "4.2"
  },
  {
   "question": "Which measure set BEST hardens containers that serve models in production?",
   "options": [
    "Full OS base images, so that every library and system tool the model might need at runtime is already available and patched together",
    "Debugging tools such as shells and package managers baked in so issues can be fixed live",
    "Kernel namespace isolation alone, since containers already separate processes from the host",
    "Minimal signed base images, vulnerability scanning, a non-root user and a read-only root filesystem"
   ],
   "correct": 3,
   "explanation": "Minimal, scanned, signed images run as non-root with immutable filesystems shrink the attack surface and block tampering. Full OS images and debug tooling give an attacker more to work with. Namespaces are a single layer that container escapes can defeat.",
   "subtopic": "4.2"
  },
  {
   "question": "Which OWASP Top 10 for LLM Applications risk covers denial-of-wallet attacks, in which attackers drive up inference costs?",
   "options": [
    "Excessive Agency",
    "Unbounded Consumption",
    "Improper Output Handling",
    "Supply Chain"
   ],
   "correct": 1,
   "explanation": "Unbounded Consumption covers uncontrolled resource use, including denial of service, denial of wallet and model extraction by volume. Excessive Agency is about too much functionality, permission or autonomy. Improper Output Handling is about unvalidated output reaching downstream systems. Supply Chain covers third-party components.",
   "subtopic": "4.2"
  },
  {
   "question": "A data-analysis agent writes and runs Python code to answer user questions. Which control BEST contains the risk of malicious or faulty generated code?",
   "options": [
    "Run each execution in an isolated sandbox with no credentials, no default network, and resource and time limits",
    "Scan the generated code for dangerous keywords such as os.system before running it on the agent host",
    "Run the code on the agent host under the agent's own service account, and log every command it executes to the SIEM for review",
    "Have the model review its own code for safety issues before execution"
   ],
   "correct": 0,
   "explanation": "Sandboxing limits impact whatever the code does, which is the reliable control for untrusted execution. Keyword scanning is easily bypassed. Running on the host with the agent's credentials maximizes blast radius, and logging only detects. Self-review uses the same model that may be manipulated.",
   "subtopic": "4.2"
  },
  {
   "question": "An organization is building an on-premises GPU training cluster. Which physical and environmental consideration is MOST specific to high-density AI racks?",
   "options": [
    "Power and cooling capacity, often liquid cooling and redundant power, sized for very high per-rack draw",
    "Badge readers and mantraps at the data center entrance",
    "Visitor sign-in logs reviewed by facilities staff each month",
    "CCTV coverage of loading docks and corridors"
   ],
   "correct": 0,
   "explanation": "GPU racks draw far more power and produce far more heat than typical servers, so power and cooling engineering is the AI-specific availability concern. Entry controls, visitor logs and CCTV are necessary but are generic to any data center.",
   "subtopic": "4.2"
  },
  {
   "question": "Which feature set makes a model registry MOST useful as a security control?",
   "options": [
    "A shared file share with one folder per model version that all data scientists can write to",
    "A mutable 'latest' tag that production deployments always pull, so that security fixes and retrained versions roll out automatically without manual steps",
    "Signed, immutable versions with access control, provenance metadata and an approval workflow for promotion",
    "Storage of models alongside training notebooks so every result can be reproduced"
   ],
   "correct": 2,
   "explanation": "A registry protects integrity when versions are signed and immutable, access is controlled, provenance is recorded and promotion requires approval. A writable share has no integrity. A mutable 'latest' tag lets a tampered model flow straight to production. Co-locating models with notebooks helps reproducibility but provides no control.",
   "subtopic": "4.3"
  },
  {
   "question": "Why do secure ML pipelines prefer formats such as safetensors over Python pickle for distributing model weights?",
   "options": [
    "Pickle files are much larger, which increases storage and transfer cost",
    "Safetensors files are encrypted by default, protecting the weights at rest",
    "Pickle files cannot be signed, so their provenance cannot be verified",
    "Loading a pickle file can execute arbitrary code embedded in it"
   ],
   "correct": 3,
   "explanation": "Pickle deserialization can run attacker-supplied code, so a malicious model file becomes remote code execution when it is loaded. Safetensors stores only tensor data. Size is not the security issue, safetensors does not encrypt, and any file, pickle included, can be hashed and signed.",
   "subtopic": "4.3"
  },
  {
   "question": "An ML team's training image includes over 300 open-source Python packages. What does adding dependency scanning to their CI pipeline MOST directly provide?",
   "options": [
    "Assurance that the training data is free from poisoning",
    "Detection of components with known vulnerabilities or malicious versions before the image is promoted",
    "Verification that the trained model meets accuracy thresholds",
    "Proof of where each model weight file came from"
   ],
   "correct": 1,
   "explanation": "Software composition analysis checks third-party libraries against vulnerability and malware data. It does not test data for poisoning (data validation), measure model quality (evaluation gates) or establish model provenance (signing and lineage).",
   "subtopic": "4.3"
  },
  {
   "question": "Which statement BEST describes a validation gate in an MLOps pipeline?",
   "options": [
    "A dashboard that shows model metrics so reviewers can decide later whether to roll back",
    "An enforced, automated checkpoint that blocks promotion unless criteria such as signatures, evaluations and approvals pass",
    "A post-deployment review held a month after release to capture lessons learned",
    "A detailed pre-release checklist on the team wiki that engineers are expected to complete and sign off before every production release"
   ],
   "correct": 1,
   "explanation": "A gate is enforced by the pipeline and stops promotion on failure. Dashboards and post-release reviews are after-the-fact. A wiki checklist relies on convention, which is exactly what gating is meant to replace.",
   "subtopic": "4.3"
  },
  {
   "question": "A data source used last quarter is found to contain a poisoned batch. What capability lets the team quickly find every fine-tuned model affected?",
   "options": [
    "Model cards describing each model's intended use and limitations",
    "Production drift monitoring on each model's input distribution",
    "Lineage tracking that links dataset versions and hashes to each fine-tuning run and resulting model version",
    "Red-team reports from each model's pre-release assessment"
   ],
   "correct": 2,
   "explanation": "Only lineage records which data went into which model, so the blast radius of a poisoned batch can be found. Model cards are descriptive and rarely list exact data versions. Drift monitoring may not notice a targeted poison. Red-team reports don't map data to models.",
   "subtopic": "4.3"
  },
  {
   "question": "What capability does SISA (Sharded, Isolated, Sliced, Aggregated) training provide?",
   "options": [
    "Removing specific records' influence by retraining only the shard that contained them",
    "Formal differential-privacy guarantees for every record in the training set",
    "Training across organizations without sharing raw data between them",
    "Complete prevention of membership-inference attacks against the model"
   ],
   "correct": 0,
   "explanation": "SISA splits training data into isolated shards with separate sub-models, so an erasure request means retraining one shard rather than the whole model. It is not differential privacy, not federated learning, and does not by itself prevent membership inference.",
   "subtopic": "4.3"
  },
  {
   "question": "A chatbot's responses are inserted into a web page as raw HTML. An attacker gets the model to emit a script that runs in other users' browsers. Which control MOST directly addresses this?",
   "options": [
    "Treat model output as untrusted and apply context-appropriate encoding and validation before rendering",
    "Deploy a prompt-injection classifier on user inputs so that attempts to make the chatbot produce scripts are detected and blocked",
    "Apply per-user rate limits to the chatbot endpoint",
    "Add a system prompt instruction telling the model never to produce HTML"
   ],
   "correct": 0,
   "explanation": "This is the OWASP risk Improper Output Handling: output reaches an interpreter, the browser, without encoding. Output encoding fixes it whatever the model emits. Input classifiers and prompt instructions reduce but cannot guarantee clean output. Rate limiting does not address injection at all.",
   "subtopic": "4.4"
  },
  {
   "question": "What is the PRIMARY purpose of context boundary validation in an LLM application?",
   "options": [
    "To make sure that the system prompt, conversation history and retrieved context all fit within the model's maximum context window without truncation",
    "To verify that the user's prompt is written in a language the model supports",
    "To keep trusted instructions apart from untrusted retrieved or tool content, and to check that context stays within the user's entitlements",
    "To compress long retrieved documents so that response latency stays low"
   ],
   "correct": 2,
   "explanation": "Context boundary validation is a security control: it marks and isolates untrusted data so that it is not treated as instruction, and it verifies that context belongs to the caller. Window size, language and compression are functional concerns.",
   "subtopic": "4.4"
  },
  {
   "question": "What is the key security advantage of guardrails enforced in the agent harness over guardrails written into the system prompt?",
   "options": [
    "Harness controls cost fewer tokens per request than long system prompts",
    "Harness controls are deterministic code outside the model, so they hold even when the model is manipulated",
    "Harness controls improve the accuracy of the model's answers",
    "Harness controls can be adjusted by end users to suit their own workflows, which makes them more likely to be kept enabled than rigid prompt rules"
   ],
   "correct": 1,
   "explanation": "A system prompt is only a suggestion to a model that can be manipulated. Harness checks such as tool allow-lists, argument validation, budgets and approvals are enforced regardless of model output. Token cost and accuracy are not the security point, and user-modifiable guardrails would be a weakness.",
   "subtopic": "4.4"
  },
  {
   "question": "An LLM gateway calls an external content-safety service. If that service times out, what does a fail-secure design require?",
   "options": [
    "Pass the request through unfiltered so that availability is preserved for users",
    "Block or hold the request and return a safe error rather than passing it through unfiltered",
    "Retry the safety service indefinitely until it responds",
    "Switch to the model's own self-assessment of whether the content is safe"
   ],
   "correct": 1,
   "explanation": "Fail secure means that a control failure produces a safe state, not a bypass. Failing open turns any outage, or any attacker-induced overload, into a filter bypass. Unbounded retries cause cascading failure. Model self-assessment is not an equivalent control.",
   "subtopic": "4.4"
  },
  {
   "question": "Which test BEST validates exception handling in an agentic application?",
   "options": [
    "Run unit tests on the happy path of each tool integration",
    "Load test the application at expected peak traffic and confirm that latency, throughput and error-rate targets are met under normal conditions",
    "A/B test two system prompts to see which gives higher user satisfaction",
    "Inject tool timeouts, malformed output and oversized inputs, then verify the system fails safely without leaking details"
   ],
   "correct": 3,
   "explanation": "Exception-handling validation deliberately triggers failure conditions and checks the outcome: blocked actions, generic errors, bounded retries. Happy-path tests skip failures. Load tests at expected peak measure performance, not error paths. A/B testing measures quality.",
   "subtopic": "4.4"
  },
  {
   "question": "Why do AI agents need their own classification within non-human identity (NHI) programs?",
   "options": [
    "They can complete MFA prompts on their own, so the organization's existing human authentication policies can be applied to them directly and uniformly",
    "They act autonomously and often on behalf of a human, so they need their own identity linked to the delegating user",
    "They run only inside a single application, so they never need credentials of their own",
    "They are covered by the human user's identity, so no separate lifecycle is needed"
   ],
   "correct": 1,
   "explanation": "Agents combine autonomy with delegated authority, so accountability requires an agent identity plus a record of who it is acting for. Agents can't meaningfully perform MFA. They usually call many systems and need credentials. Treating them as the user hides who actually acted.",
   "subtopic": "4.5"
  },
  {
   "question": "What does RFC 8693 define?",
   "options": [
    "OAuth 2.0 Demonstrating Proof of Possession (DPoP) for sender-constraining tokens",
    "OAuth 2.0 Token Exchange, through which a client trades one security token for another, for example for delegation",
    "Resource Indicators that let a client name the resource a token is intended for",
    "OAuth 2.0 Protected Resource Metadata for discovering authorization servers"
   ],
   "correct": 1,
   "explanation": "RFC 8693 is OAuth 2.0 Token Exchange, with subject and actor tokens and delegation and impersonation semantics. DPoP is RFC 9449, Resource Indicators are RFC 8707, and Protected Resource Metadata is RFC 9728.",
   "subtopic": "4.5"
  },
  {
   "question": "In a delegation token produced through RFC 8693 token exchange, what does the 'act' claim provide?",
   "options": [
    "The identity of the party acting on behalf of the subject, preserving accountability for the actor",
    "The list of scopes the acting party is allowed to use",
    "The time after which the delegated token can no longer be used",
    "The resource server the delegated token is intended for"
   ],
   "correct": 0,
   "explanation": "The 'act' (actor) claim records who is acting for the subject, and it can be nested to show a delegation chain. That is what supports non-repudiation in agent workflows. Scopes, expiry ('exp') and audience ('aud') are carried in other claims.",
   "subtopic": "4.5"
  },
  {
   "question": "Which machine-to-machine authentication approach is the LEAST secure for an inference service calling a feature store?",
   "options": [
    "OAuth client credentials with short-lived, audience-restricted access tokens",
    "Mutual TLS using workload certificates that rotate automatically",
    "Cloud workload identity federation that issues short-lived credentials",
    "A long-lived static API key shared by several services"
   ],
   "correct": 3,
   "explanation": "Static shared keys are long-lived, bearer-only and not attributable to one workload, so their theft is hard to detect and contain. The other three all give short-lived or cryptographically bound credentials tied to one workload.",
   "subtopic": "4.5"
  },
  {
   "question": "What does sender-constraining an access token, for example with mTLS-bound tokens (RFC 8705) or DPoP (RFC 9449), primarily prevent?",
   "options": [
    "Issuance of tokens with broader scopes than the client requested",
    "Expiry of tokens while long-running agent tasks are still executing",
    "Use of a stolen token by a party that doesn't hold the bound private key",
    "Disclosure of token contents to the resource server"
   ],
   "correct": 2,
   "explanation": "Sender-constrained tokens are bound to a key the legitimate client holds, so a stolen bearer token cannot simply be replayed. They do not control scope breadth, lifetime, or visibility of claims to the resource server.",
   "subtopic": "4.5"
  },
  {
   "question": "A security scan finds an LLM provider API key hard-coded in a data scientist's notebook, which was pushed to an internal Git repository. What is the BEST remediation?",
   "options": [
    "Make the repository private, restrict it to the data science team, and enable branch protection so the notebook can't be changed without review",
    "Revoke and rotate the key, then have the notebook get short-lived credentials from a secrets vault at run time",
    "Add the notebook to .gitignore so that future versions are not committed",
    "Encrypt the notebook file in the repository with a team-shared password"
   ],
   "correct": 1,
   "explanation": "An exposed secret must be assumed compromised, so revoke it first, then remove the pattern by brokering credentials from a vault. Restricting the repo or ignoring the file leaves the exposed key valid in history. A shared password just moves the secret problem.",
   "subtopic": "4.5"
  },
  {
   "question": "A user holds read:docs, write:docs and read:calendar. An assistant agent is allowed read:docs and read:email. Following least privilege, which scopes should the agent's delegated token carry when acting for this user?",
   "options": [
    "read:docs, write:docs and read:calendar",
    "read:docs and read:email",
    "read:docs, write:docs, read:calendar and read:email",
    "read:docs only"
   ],
   "correct": 3,
   "explanation": "The delegated token should carry no more than the intersection of what the user may do and what the agent is allowed to do, which here is read:docs. The user's full set over-grants the agent. The agent's set would let it read email the user hasn't delegated. The union is the worst case. RFC 8693 provides the exchange mechanism, and the authorization server's policy enforces the intersection.",
   "subtopic": "4.6"
  },
  {
   "question": "Which arrangement BEST applies separation of duties to an AI coding agent?",
   "options": [
    "The agent can merge its own pull requests, but only when every automated unit, integration and security test in the pipeline passes",
    "The agent and its human operator share one account so all actions are recorded together",
    "The agent can open pull requests, but a human or a separate identity must review and approve merges to the main branch",
    "The agent has full repository admin rights but every action is logged"
   ],
   "correct": 2,
   "explanation": "SoD means that no single identity can both propose and approve a high-impact change. Self-merging on green tests puts both duties in one identity. A shared account destroys attribution. Logging admin actions detects abuse after the fact but does not separate duties.",
   "subtopic": "4.6"
  },
  {
   "question": "A policy states: an agent may read a document only if its classification is Internal or lower, it belongs to the delegating user's department, and the request is during business hours. Which access-control model BEST expresses this?",
   "options": [
    "Role-based access control (RBAC)",
    "Attribute-based access control (ABAC)",
    "Discretionary access control (DAC)",
    "Mandatory access control (MAC) using only clearance labels"
   ],
   "correct": 1,
   "explanation": "The rule combines resource attributes (classification, department), subject attributes (the delegating user) and environment attributes (time), which is what ABAC evaluates. RBAC would need a role explosion. DAC leaves decisions to owners. Label-only MAC can't express department or time conditions.",
   "subtopic": "4.6"
  },
  {
   "question": "What is the main benefit of just-in-time (JIT) access for administrators and agents of an AI platform?",
   "options": [
    "It speeds up model training by pre-provisioning GPU quotas",
    "It replaces the need for full authentication when urgent access is needed, by issuing a temporary bypass that is logged for later review",
    "It removes standing privilege by granting time-bound elevation only when requested and approved",
    "It permanently grants the highest role so that work is never blocked"
   ],
   "correct": 2,
   "explanation": "JIT elevation shrinks the window in which powerful permissions exist, so a stolen credential or hijacked agent has less to abuse. It has nothing to do with GPU quotas, never bypasses authentication, and is the opposite of permanent high privilege.",
   "subtopic": "4.6"
  },
  {
   "question": "Which OWASP risk describes an LLM-based system that has been granted excessive functionality, permissions or autonomy?",
   "options": [
    "Agent Goal Hijack (OWASP Top 10 for Agentic Applications)",
    "Unbounded Consumption (OWASP Top 10 for LLM Applications)",
    "Rogue Agents (OWASP Top 10 for Agentic Applications)",
    "Excessive Agency (OWASP Top 10 for LLM Applications)"
   ],
   "correct": 3,
   "explanation": "Excessive Agency is the LLM Top 10 risk defined by too much functionality, permission or autonomy. ASI01 Agent Goal Hijack, in the separate Agentic Top 10, is about redirecting an agent's goals through manipulated content. Unbounded Consumption is resource exhaustion. ASI10 Rogue Agents covers agents that deviate from their intended behavior.",
   "subtopic": "4.6"
  },
  {
   "question": "In the OWASP Top 10 for Agentic Applications (2026), what is ASI03?",
   "options": [
    "Agent Goal Hijack",
    "Tool Misuse and Exploitation",
    "Memory & Context Poisoning",
    "Identity and Privilege Abuse"
   ],
   "correct": 3,
   "explanation": "ASI03 is Identity and Privilege Abuse: agents inheriting, reusing or escalating credentials and privileges, including unscoped delegation. ASI01 is Agent Goal Hijack, ASI02 is Tool Misuse and Exploitation, and ASI06 is Memory & Context Poisoning.",
   "subtopic": "4.6"
  },
  {
   "question": "Which information is MOST important to record for each non-human identity in an AI identity inventory?",
   "options": [
    "Accountable owner, purpose, privileges, credential type and expiry, and the systems it can reach",
    "The programming language and framework the agent was built with",
    "The model's benchmark scores and the date it was last fine-tuned",
    "The number of users who have interacted with the agent"
   ],
   "correct": 0,
   "explanation": "An identity inventory exists so you can govern access: who owns the identity, why it exists, what it can do, and when its credentials expire. Build details, model quality metrics and usage counts are useful elsewhere but don't support access governance.",
   "subtopic": "4.7"
  },
  {
   "question": "What does an Identity Security Posture Management (ISPM) capability primarily provide?",
   "options": [
    "Runtime blocking of prompt-injection attempts against LLM applications",
    "Continuous discovery of identity misconfigurations, such as dormant accounts, over-privileged NHIs and missing MFA",
    "Encrypted storage and scheduled rotation of API keys, tokens and other secrets",
    "Automatic issuance and renewal of short-lived X.509 certificates to every workload in a service mesh, based on attested workload identity"
   ],
   "correct": 1,
   "explanation": "ISPM continuously assesses the posture of identities and their permissions and prioritizes fixes. Prompt-injection blocking is a guardrail. Certificate issuance is workload identity infrastructure (for example SPIRE). Secret storage and rotation is a vault's job.",
   "subtopic": "4.7"
  },
  {
   "question": "What is the PRIMARY security value of token accounting in an AI platform?",
   "options": [
    "It encrypts prompts and completions so that the token contents can't be read by administrators reviewing logs or by the model provider",
    "It reduces the number of tokens a model needs to answer a question",
    "It replaces the need for authentication on inference endpoints",
    "It attributes model token use and cost to each user, agent and application, revealing abuse and supporting quotas"
   ],
   "correct": 3,
   "explanation": "Token accounting ties consumption to identities, which makes anomalies such as a sudden spike from one key visible and makes per-identity limits enforceable. It isn't encryption or prompt optimization, and it depends on authentication rather than replacing it.",
   "subtopic": "4.7"
  },
  {
   "question": "Why should agent sessions and runs have idle and absolute time-outs?",
   "options": [
    "To limit how long a hijacked or runaway session can keep acting with its delegated authority",
    "To reduce the model's context window so responses are faster",
    "To make sure agents finish tasks before the end of the business day",
    "To lower the storage needed for conversation history"
   ],
   "correct": 0,
   "explanation": "Time-outs bound the exposure window of delegated tokens and sessions, so a compromised or looping agent can't act indefinitely. Response speed, scheduling and storage savings are side effects at most.",
   "subtopic": "4.7"
  },
  {
   "question": "An on-premises GPU cluster is patched every month. Its server management controllers still use default passwords and sit on the same network as the training jobs. What is the PRIMARY risk?",
   "options": [
    "Training jobs will run more slowly, because management traffic uses the same bandwidth",
    "Model accuracy will drift, because the controllers change GPU settings over time",
    "The cluster will fail a software license audit, because the controllers are missing from the inventory",
    "An attacker could control the hosts below the operating system"
   ],
   "correct": 3,
   "explanation": "Management controllers can restart, reconfigure or reimage a server without going through the operating system, so patching the operating system does not protect against them. They need strong credentials, current firmware and a separate network. Bandwidth and licensing are minor by comparison, and controllers do not cause model drift.",
   "subtopic": "4.2"
  },
  {
   "question": "The vendor of a prompt-injection classifier releases a new version. What should happen BEFORE it replaces the current one in production?",
   "options": [
    "Read the vendor's release notes and confirm that the detection rate has improved since the last version",
    "Test both versions on attack and normal inputs and compare the errors",
    "Deploy it to all users and watch the block rate for a week",
    "Lower the blocking threshold so that the new version catches more"
   ],
   "correct": 1,
   "explanation": "A guardrail change can miss attacks the old version caught or block legitimate users, so both error types are compared on the organization's own tests. Release notes are claims, not evidence. A full rollout tests the change on every user at once. Changing the threshold at the same time makes the result harder to interpret.",
   "subtopic": "4.4"
  },
  {
   "question": "In quarterly access reviews, managers approve every AI agent permission because they cannot tell which ones are needed. Which change would MOST improve the reviews?",
   "options": [
    "Hold the reviews every month instead of every quarter",
    "Move the reviews to the team that built the agents",
    "Show each permission's purpose and last use, and remove unused ones",
    "Require managers to sign a statement that they have read and understood the full list of permissions"
   ],
   "correct": 2,
   "explanation": "Reviewers approve everything when they lack information. Purpose, ownership and usage data let them decide, and removal by default means an unused permission needs a reason to stay. More frequent reviews repeat the same problem. The team that built the agents would be reviewing its own access. A signed statement adds paperwork, not insight.",
   "subtopic": "4.7"
  }
 ],
 "exam": [
  {
   "question": "A retailer's customer-service RAG assistant indexes product manuals, public product reviews and internal pricing memos in a single vector store. During testing, a red-teamer posts a review containing hidden instructions. Later, the assistant reveals the internal minimum discount to an ordinary customer. Launch is in two weeks. What is the BEST architectural fix?",
   "options": [
    "Separate the corpora by sensitivity and filter retrieval by the requester's entitlements, so customer sessions can't reach internal memos",
    "Deploy a prompt-injection classifier on customer chat inputs before they reach the model",
    "Remove public reviews from the index permanently and rebuild it from trusted manuals and memos only, so external content can no longer carry hidden instructions",
    "Add a system prompt instruction forbidding the assistant to disclose internal pricing"
   ],
   "correct": 0,
   "explanation": "The root problem is that a customer session could reach internal data at all. Permission-aware retrieval and separate corpora remove that trust assumption, whatever injection path is used. An input classifier misses indirect injection carried in retrieved reviews. Dropping reviews closes one channel but leaves memos retrievable. A system-prompt instruction can itself be overridden by injection.",
   "subtopic": "4.1"
  },
  {
   "question": "An enterprise lets AI agents running inside its Kubernetes cluster call any internal service without presenting tokens, on the grounds that network policies already block ingress from outside the cluster. Which Zero Trust tenet does this MOST clearly violate?",
   "options": [
    "All data in transit between services must be encrypted",
    "Workloads should be configured with only the functions and services they need",
    "Security monitoring should continuously collect telemetry on the state of assets, network traffic and access requests to improve posture",
    "Access should be granted per request based on authenticated identity and policy, not on network location"
   ],
   "correct": 3,
   "explanation": "Trusting any caller inside the cluster is implicit trust by network location, which is the core thing NIST SP 800-207 rejects. Encryption, monitoring and least functionality are all good practices, but none of them is the tenet being broken when unauthenticated calls are allowed because of where they come from.",
   "subtopic": "4.1"
  },
  {
   "question": "A popular agent framework ships with shell execution, file write and web fetch tools enabled by default, and developers are expected to disable what they don't need. What should the platform security team recommend FIRST?",
   "options": [
    "Train developers to remember to disable unused tools before deploying an agent",
    "Publish an organizational baseline that disables all tools by default and requires reviewed enablement per agent",
    "Monitor shell-tool usage in production, and alert the SOC whenever an agent runs a command that is not on the list of approved administrative commands",
    "Ban the framework and require teams to build agents from scratch"
   ],
   "correct": 1,
   "explanation": "Secure defaults mean the safe state is the starting state, so an enforced deny-by-default baseline fixes the problem for every agent. Training depends on people remembering. Monitoring detects misuse but leaves the exposure in place. Banning the framework is disproportionate when its configuration can be controlled.",
   "subtopic": "4.1"
  },
  {
   "question": "A company exposes a proprietary fraud classifier through a public API that returns full probability scores for every class. A threat model flags model extraction. Which control set MOST reduces this risk while keeping the service useful?",
   "options": [
    "Return only the decision or a coarse confidence band, with per-client query quotas and monitoring for systematic probing",
    "Encrypt the model weights at rest and in transit on the serving cluster",
    "Watermark the model and its outputs so that any stolen or distilled copy can be identified and the organization can take legal action against the thief",
    "Upgrade the API to TLS 1.3 with strong cipher suites"
   ],
   "correct": 0,
   "explanation": "Extraction works by querying the endpoint at volume and learning from detailed outputs, so limiting output detail and query volume attacks the method directly. Encryption protects stored weights, not the inference interface. Watermarking helps prove theft after it happens. TLS protects the channel, but the attacker is a legitimate API client.",
   "subtopic": "4.1"
  },
  {
   "question": "Which statement about the Cloud Security Alliance's MAESTRO framework is accurate?",
   "options": [
    "It replaces STRIDE with six threat categories designed specifically for large language models",
    "It is a NIST profile that maps the AI RMF Govern, Map, Measure and Manage functions onto the specific risks of autonomous agents and multi-agent systems",
    "It structures agentic AI threat modeling across seven layers, from foundation models to the agent ecosystem, plus cross-layer threats",
    "It is a ranked list of the ten most critical risks for agentic applications"
   ],
   "correct": 2,
   "explanation": "MAESTRO is CSA's layered agentic threat-modeling framework. Its seven layers run from Foundation Models to Agent Ecosystem, with Security and Compliance as a vertical layer, and it adds cross-layer analysis. It complements rather than redefines STRIDE, is not a NIST publication, and is not a ranked list (that is the OWASP Agentic Top 10).",
   "subtopic": "4.1"
  },
  {
   "question": "A trading desk's copilot must answer within 300 ms. Adding an LLM-based output safety classifier raises latency to 900 ms. Most answers are market summaries, but the copilot can also draft client messages. Leadership asks the security architect for a recommendation. What is the BEST approach?",
   "options": [
    "Remove the output classifier so the copilot meets its latency target",
    "Keep the heavy classifier on every response and relax the latency target to one second for all queries, since consistent screening is easier to explain to regulators",
    "Move the output classifier to a weekly batch review of logged responses",
    "Tier the guardrails: fast lightweight checks in-line on every response, with the heavy classifier reserved for higher-risk actions such as client messages"
   ],
   "correct": 3,
   "explanation": "Architectural trade-offs should follow risk. Tiering keeps low-risk summaries fast while still screening the outputs that can cause harm. Removing the control accepts unmanaged risk. Applying the heavy check everywhere spends latency where little risk exists. Weekly batch review catches problems only after clients have received them.",
   "subtopic": "4.1"
  },
  {
   "question": "A defense contractor must keep export-controlled technical data inside its own accredited environment and needs complete audit logs of all prompts and outputs. Which deployment option BEST fits?",
   "options": [
    "A hosted model API with a contractual zero-data-retention agreement",
    "A hosted model API running in a cloud region located in the same country",
    "A hosted model API, with a gateway that anonymizes prompts and strips document identifiers before any request leaves the contractor's network boundary",
    "A self-managed open-weight model inside the accredited environment, with the contractor owning patching and hardening"
   ],
   "correct": 3,
   "explanation": "The data may not leave the accredited boundary, so only self-managed hosting meets the requirement. The trade-off is that the contractor takes on patching, hardening and capacity. Zero retention, in-country regions and anonymization all still send controlled data to a third party, and anonymizing technical data rarely removes what makes it controlled.",
   "subtopic": "4.1"
  },
  {
   "question": "A developer builds a remote MCP server that wraps the company ticketing API. To save effort, the server takes the bearer token the MCP client sends and forwards it unchanged to the ticketing API. The client originally obtained that token from the corporate IdP for the ticketing API's audience. A reviewer is asked for the MOST significant issue. What is it?",
   "options": [
    "Token passthrough: the server relays a token that wasn't issued for it, which defeats audience binding and creates confused-deputy risk",
    "The server should verify the token's signature, issuer and expiry before forwarding it, so that only genuine, unexpired corporate tokens reach the ticketing API",
    "The ticketing API should also require mutual TLS from the MCP server",
    "The server should use the STDIO transport so no tokens are needed"
   ],
   "correct": 0,
   "explanation": "The MCP authorization spec requires servers to accept only tokens issued for themselves and forbids passing client tokens through to upstream APIs. The server should get its own token for the downstream call. Checking the signature still accepts a token meant for another audience. mTLS adds a layer but leaves the passthrough design in place. STDIO is for local servers and does not fit a remote server.",
   "subtopic": "4.1"
  },
  {
   "question": "Why does the MCP authorization specification require clients to send an RFC 8707 resource parameter in authorization and token requests?",
   "options": [
    "So the client can find out which authorization server protects the MCP server, and then fetch that authorization server's metadata document",
    "So the token is bound to one specific MCP server and can't be reused at other servers",
    "So the client can register itself dynamically with the authorization server",
    "So the authorization server encrypts the token for the MCP server's public key"
   ],
   "correct": 1,
   "explanation": "Resource indicators name the intended audience, so the issued token is valid only at that MCP server. That blocks token reuse and confused-deputy attacks. Authorization server discovery uses Protected Resource Metadata (RFC 9728). Client registration is a separate mechanism. RFC 8707 does not define token encryption.",
   "subtopic": "4.1"
  },
  {
   "question": "An organization will let partner companies' agents delegate purchasing tasks to its procurement agent over the A2A protocol. What should be done FIRST when a new partner agent is onboarded?",
   "options": [
    "Accept requests from any agent that serves an Agent Card at the standard well-known path",
    "Rely on the partner's contractual warranty that its agent is secure",
    "Verify the partner agent's identity and its (ideally signed) Agent Card, and map it to a scoped identity using the declared auth scheme",
    "Allow the partner's traffic through and monitor its agent's messages for anomalies after go-live, tightening controls if any suspicious behavior is seen"
   ],
   "correct": 2,
   "explanation": "A2A Agent Cards advertise identity, skills and supported security schemes, but they must be verified, and each peer should map to a least-privilege identity before trust is granted. Anyone can serve a card at a well-known path. Contracts allocate liability but don't enforce access. Monitoring after go-live is a later layer, not the first step.",
   "subtopic": "4.1"
  },
  {
   "question": "A company trains models on-premises and serves them from the cloud. An external scan finds the experiment-tracking server reachable from the internet without authentication. It holds experiment artifacts and copies of model weights. What should the security team do FIRST?",
   "options": [
    "Rotate every model-provider API key used anywhere in the organization",
    "Remove the public exposure at once by restricting access or requiring authentication, then review its logs for exfiltration",
    "Enable encryption at rest on the server's artifact storage",
    "Start a project to migrate experiment tracking to a managed cloud service that has authentication, encryption and audit logging built in by default"
   ],
   "correct": 1,
   "explanation": "Containment comes first: close the exposure, then determine whether data was taken. Mass key rotation may later be justified by findings but does not stop the ongoing exposure. Encryption at rest doesn't stop access through an unauthenticated application. Migration is a long-term improvement, not a first response.",
   "subtopic": "4.2"
  },
  {
   "question": "For convenience, a team runs model training and production inference in the same cloud project under one service account. Which risk does this MOST increase?",
   "options": [
    "Inference latency increases because training jobs share the same network",
    "Cloud costs become much harder to attribute between training and inference, which weakens budget controls and hides denial-of-wallet activity",
    "Model drift goes undetected because metrics are mixed together",
    "Compromise of the internet-facing inference service gives access to training data and model artifacts"
   ],
   "correct": 3,
   "explanation": "Without isolation, the most exposed component (inference) inherits every privilege of the most sensitive one (training data and artifact write access), so the blast radius is maximal. Latency, cost attribution and metric mixing are operational issues, not the dominant security risk.",
   "subtopic": "4.2"
  },
  {
   "question": "Which approach provides the STRONGEST isolation for running untrusted, agent-generated code on a multi-tenant platform?",
   "options": [
    "A fresh microVM for each execution with no network access and an ephemeral filesystem",
    "A standard container that shares the host kernel and uses the default seccomp profile",
    "A separate Linux user account for each tenant on a shared host",
    "A restricted Python execution environment inside the agent's own process"
   ],
   "correct": 0,
   "explanation": "MicroVMs give each execution its own kernel behind a hardware virtualization boundary, and no network plus ephemeral storage limits what code can reach or persist. Containers share the host kernel, so a kernel exploit escapes. User accounts on a shared host are weaker still. In-process restricted execution has a long history of escapes.",
   "subtopic": "4.2"
  },
  {
   "question": "After a free-tier chatbot launches publicly, daily inference costs jump 40-fold overnight. Logs show thousands of new accounts created with disposable email addresses. Each sends maximum-length prompts asking for maximum-length answers in parallel. Paying customers report slow responses. What is the BEST response?",
   "options": [
    "Autoscale GPU capacity and add a second region so that latency for paying customers returns to normal while the free-tier activity is investigated further",
    "Enforce per-identity token quotas, length caps, concurrency and rate limits, and strengthen free-tier signup verification",
    "Block the disposable email domains seen in the logs",
    "Switch the free tier to a smaller, cheaper model"
   ],
   "correct": 1,
   "explanation": "This is unbounded consumption (denial of wallet plus service degradation). Per-identity consumption limits with stronger signup controls address it whatever account the attacker uses. Autoscaling raises the bill further. Blocking known domains is easily evaded. A cheaper model reduces cost per request but leaves consumption unbounded.",
   "subtopic": "4.2"
  },
  {
   "question": "How does compute throttling differ from simple request-rate limiting for LLM workloads?",
   "options": [
    "Throttling caps the resources consumed (tokens, GPU time, concurrency), because one request can cost far more than another",
    "Throttling applies only to training jobs, while rate limiting applies only to inference",
    "Throttling is enforced by the model itself, while rate limiting is enforced by the infrastructure in front of it",
    "Throttling blocks an abusive client permanently after a threshold, while rate limiting only delays requests temporarily until the next time window opens"
   ],
   "correct": 0,
   "explanation": "Request counts don't reflect cost when one prompt can consume thousands of tokens or long GPU time, so resource-based throttling complements rate limits. Neither is restricted to training or inference, neither implies a permanent block, and both are enforced by infrastructure, not by the model.",
   "subtopic": "4.2"
  },
  {
   "question": "A pharmaceutical company will fine-tune a model on proprietary compound data in a public cloud. Which option gives the STRONGEST protection against data leaking between tenants through accelerators?",
   "options": [
    "Hardware-partitioned GPU instances on a host shared with other customers",
    "Time-sliced shared GPUs with memory cleared between jobs",
    "Dedicated single-tenant GPU hosts, using confidential-computing GPU modes where available",
    "Encrypting the training dataset in object storage with customer-managed keys"
   ],
   "correct": 2,
   "explanation": "Dedicated hardware removes co-tenancy, and confidential computing protects data in use. Hardware partitioning is good isolation but still shares a physical device. Time-slicing with clearing depends on the clearing being complete and leaves side channels. Storage encryption doesn't protect data while it is in GPU memory.",
   "subtopic": "4.2"
  },
  {
   "question": "A data center that will host a GPU training cluster is choosing fire suppression. Which choice BEST protects the equipment while meeting life-safety and environmental requirements?",
   "options": [
    "A clean-agent gaseous system designed for electronic equipment, or a pre-action sprinkler system",
    "A wet-pipe sprinkler system that is always charged with water",
    "Portable CO2 extinguishers placed in each row, with no fixed system",
    "A newly installed Halon 1301 system"
   ],
   "correct": 0,
   "explanation": "Clean agents put out fires without residue and pre-action systems avoid accidental discharge, so both suit dense electronics. Wet-pipe systems risk water damage from leaks or a single head failing. Portable extinguishers alone are inadequate for a large hall. Halon production is phased out under the Montreal Protocol, so new Halon installations are not an acceptable choice.",
   "subtopic": "4.2"
  },
  {
   "question": "During a heat wave, a chiller fails and the facility must emergency-shut a training cluster, losing three days of training progress. Which combination of controls would have MOST reduced the impact?",
   "options": [
    "Upgrading the fire suppression system to a clean-agent design",
    "Adding UPS battery and generator capacity for the training cluster so that it can keep running through any loss of utility power or facility systems",
    "Redundant cooling with environmental monitoring and alerts, plus frequent training checkpoints",
    "Installing locking rack doors and access logging"
   ],
   "correct": 2,
   "explanation": "Redundant cooling and early alerting reduce the chance of shutdown, and checkpoints limit the work lost if one happens. Fire suppression, UPS and rack locks address other threats. A UPS keeps servers powered but doesn't remove heat.",
   "subtopic": "4.2"
  },
  {
   "question": "Which hardening step BEST reduces the risk of model weights being exfiltrated from cloud object storage?",
   "options": [
    "Turning on object versioning so earlier copies of the weights can be recovered",
    "Relying on the provider's default server-side encryption",
    "Private endpoints and a deny-by-default bucket policy limited to specific workload identities, with customer-managed keys",
    "Enabling detailed access logging on the bucket, forwarding it to the SIEM, and reviewing download activity for the model weights every quarter"
   ],
   "correct": 2,
   "explanation": "Limiting network paths and identities that can read the weights prevents exfiltration, and customer-managed keys add a separate access check. Versioning protects integrity and recovery, not confidentiality. Default encryption is transparent to anyone authorized to read the bucket. Quarterly log review detects exfiltration months later.",
   "subtopic": "4.2"
  },
  {
   "question": "A deployment pipeline pulls the model tagged 'prod-latest' from the internal registry. An attacker who obtained registry write access uploads a backdoored model under the same tag. The model passes the standard accuracy evaluation and is deployed. Which control would MOST reliably have prevented this?",
   "options": [
    "Scanning model files with endpoint antivirus before deployment",
    "Signing models at build time and verifying the signature, provenance and immutable digest at deployment",
    "Raising the accuracy threshold in the pre-deployment evaluation and adding a broader benchmark suite so that any degraded model is rejected",
    "Rate-limiting uploads to the model registry"
   ],
   "correct": 1,
   "explanation": "Signature and provenance verification tied to an immutable digest proves the artifact came from the trusted build, so a swapped model fails no matter how well it scores. Antivirus doesn't recognize backdoored weights. Backdoors are designed to keep normal accuracy. Rate limiting doesn't stop a single malicious upload.",
   "subtopic": "4.3"
  },
  {
   "question": "A model-serving container runs as root and installs Python packages from the public internet with pip each time it starts. What is the BEST improvement?",
   "options": [
    "Keep the startup install but point pip at a faster mirror to reduce start time",
    "Build immutable images with pinned, pre-installed dependencies, run as non-root, and scan and sign them in CI",
    "Run the container as root only while the startup package installation completes, then drop to an unprivileged user for serving model requests",
    "Add a health check that restarts the container if a package fails to install"
   ],
   "correct": 1,
   "explanation": "Installing at runtime means each start can pull a different, possibly malicious, package version, and root makes compromise worse. Immutable, pinned, scanned and signed images fix both problems. A faster mirror and privilege dropping are partial fixes. A health check improves availability, not integrity.",
   "subtopic": "4.3"
  },
  {
   "question": "Training data arrives daily from a partner over SFTP. Which control BEST detects tampering in transit or in storage before the data is used for training?",
   "options": [
    "Requiring the SFTP connection to use strong ciphers and key-based authentication, and restricting the partner's source IP addresses at the firewall",
    "The partner signs a manifest of file hashes, verified by the pipeline before data enters immutable raw storage",
    "Deduplicating the incoming files before training",
    "Monitoring the trained model's accuracy for unexpected drops"
   ],
   "correct": 1,
   "explanation": "Signed hash manifests let the pipeline verify integrity from the source all the way to training, and immutable raw storage stops later changes. Strong transport ciphers protect only the transfer. Deduplication is a quality step. Accuracy monitoring may never notice targeted tampering and acts too late.",
   "subtopic": "4.3"
  },
  {
   "question": "Feature-engineering jobs write intermediate tables that contain raw customer personal data to a scratch bucket shared by several teams. What is the BEST control?",
   "options": [
    "Rename the tables so they don't obviously contain personal data",
    "Tokenize or mask personal data early, and restrict scratch storage to the pipeline identity with encryption and short retention",
    "Remind all teams of the data-handling policy, and require each person who accesses the scratch bucket to acknowledge it in writing every quarter",
    "Back up the scratch bucket nightly so data can be restored if lost"
   ],
   "correct": 1,
   "explanation": "Protecting confidentiality during transformation means removing sensitive values as early as possible and limiting who can reach intermediate data and for how long. Renaming is obscurity. Policy reminders don't enforce anything. Backups add more copies of the exposed data.",
   "subtopic": "4.3"
  },
  {
   "question": "A regulator asks which of 14 fine-tuned customer-support models were trained on chat transcripts from a region whose consent basis has been invalidated. The team has only the model files and an informal wiki, and needs weeks to reconstruct the answer. What should the organization implement to prevent this in future?",
   "options": [
    "Detailed model cards written at release for every model, describing intended use, limitations, evaluation results and the general sources of training data",
    "A data retention policy that deletes chat transcripts after 12 months",
    "Monthly drift reports comparing each model's production inputs with its training data",
    "Automated lineage capture per fine-tuning run: dataset versions and hashes, base model, code commit, parameters and approver"
   ],
   "correct": 3,
   "explanation": "Only machine-recorded lineage can quickly answer which data went into which model, which is the basis for both regulatory answers and unlearning. Model cards rarely list exact data versions. Retention limits future exposure but doesn't map data to models. Drift reports measure distribution change, not provenance.",
   "subtopic": "4.3"
  },
  {
   "question": "A high-risk credit model has passed every automated pipeline gate. Who should approve its promotion to production?",
   "options": [
    "The data scientist who trained it, since they understand it best",
    "An independent reviewer or risk owner who did not build the model",
    "No one, because passing all automated gates is sufficient for promotion",
    "The CI system's service account, so approval is consistent and fast"
   ],
   "correct": 1,
   "explanation": "Separation of duties at the gate means the builder can't be the only approver of a high-risk release, and a human risk decision is expected on top of automated checks. Self-approval breaks SoD. Fully automated promotion leaves out accountable judgment for high-risk systems. A service account approving is just automation under another name.",
   "subtopic": "4.3"
  },
  {
   "question": "Which validation checkpoint belongs EARLIEST in an ML training pipeline?",
   "options": [
    "Validation of incoming training data for schema, provenance and signs of poisoning",
    "Canary release of the model to a small share of production traffic",
    "Red-team evaluation of the trained model's safety behavior",
    "Post-deployment monitoring of output quality and drift"
   ],
   "correct": 0,
   "explanation": "Data validation happens at ingestion, before training spends compute on bad data and before poisoning is baked into weights. Red-team evaluation follows training, canary release follows evaluation, and monitoring follows deployment.",
   "subtopic": "4.3"
  },
  {
   "question": "A customer submits a GDPR erasure request. Their records were used to fine-tune a model that was trained with a SISA approach across eight shards, and lineage shows the records fall in two shards. Retraining the full model takes three weeks. Legal says that keeping the data's influence in the deployed model is not acceptable. What is the BEST course of action?",
   "options": [
    "Add an output filter that blocks the customer's name from appearing in any response",
    "Retrain the entire model from scratch on the cleaned dataset, since a full retrain is the only approach that gives complete certainty the data's influence is gone",
    "Delete the records from source datasets, retrain only the two affected shards, verify, and redeploy with updated lineage",
    "Remove the records from the training data and leave the model unchanged until the next scheduled retrain"
   ],
   "correct": 2,
   "explanation": "SISA was designed for this case: only the shards that held the data are retrained, removing the data's influence at a fraction of the cost. An output filter hides symptoms but leaves the data's influence in the model. Full retraining works but is unnecessary given the sharded design. Waiting leaves the deployed model in breach.",
   "subtopic": "4.3"
  },
  {
   "question": "What is the MAIN limitation of approximate machine-unlearning techniques compared with retraining without the data?",
   "options": [
    "They always require retraining the full model from scratch",
    "They cannot be applied to neural networks",
    "It is harder to verify that the data's influence has been completely removed",
    "They permanently increase inference latency"
   ],
   "correct": 2,
   "explanation": "Approximate methods adjust a trained model to mimic retraining, which is cheaper, but proving complete removal is difficult. That matters for regulatory evidence. They don't need full retraining, which is the point. They are applied to neural networks. Inference latency is not inherently affected.",
   "subtopic": "4.3"
  },
  {
   "question": "An email-triage agent summarizes incoming mail and can reply and forward messages. In testing, an external email with hidden text instructs the agent to forward the CFO's last ten emails to an outside address, and the agent does it. An input injection filter was enabled. Which control would MOST effectively prevent a recurrence?",
   "options": [
    "Enforce in the harness that forwarding to external domains needs human approval and an allow-listed recipient",
    "Retrain the injection filter with this email and similar synthetic variants, then re-run the full red-team test suite to confirm the filter now catches them",
    "Add a system prompt instruction telling the agent to ignore commands found in emails",
    "Use a larger model that is better at telling instructions from data"
   ],
   "correct": 0,
   "explanation": "Indirect injection can't be reliably filtered, so the impact has to be capped by controls outside the model on the dangerous action. Retraining the filter handles this variant, not the next one. Prompt instructions and larger models lower the odds but give no guarantee.",
   "subtopic": "4.4"
  },
  {
   "question": "Which statement about prompt sanitization is MOST accurate?",
   "options": [
    "It eliminates prompt injection when it is combined with a sufficiently detailed system prompt that explicitly lists the instructions the model must ignore",
    "It is unnecessary when the model has been safety-tuned by its provider",
    "It reduces injection risk but can't eliminate it, so it must be combined with privilege and output controls",
    "It should be applied only to user input, because retrieved documents are trusted"
   ],
   "correct": 2,
   "explanation": "Natural-language instructions have no reliable syntax to strip, so sanitization is a useful layer but never a complete defense. Detailed system prompts don't close the gap. Provider safety tuning doesn't stop injection. Retrieved content is a major injection vector and must be treated as untrusted.",
   "subtopic": "4.4"
  },
  {
   "question": "A code assistant occasionally outputs what look like real API keys, probably memorized from public code. Which control BEST reduces harm at the output stage?",
   "options": [
    "Lower the model's temperature so it produces less varied output",
    "Ask users to accept terms of use stating that they will not use, store or share any credentials the assistant shows them, and log their acceptance",
    "Rate-limit the number of code suggestions each user can request",
    "Scan responses for secret patterns and redact or block matches before display, reporting confirmed keys for revocation"
   ],
   "correct": 3,
   "explanation": "Output content filtering for secrets stops the disclosure in the moment, and reporting lets the real owners revoke the keys. Temperature changes randomness, not memorization. User agreements don't prevent misuse. Rate limits reduce volume but don't stop any one leak.",
   "subtopic": "4.4"
  },
  {
   "question": "In a multi-agent system, a research agent that reads external web content can send messages directly to the finance agent, which can initiate payments. Which orchestration guardrail is BEST?",
   "options": [
    "Give both agents the same system prompt so they follow consistent rules",
    "Increase the finance agent's model size so it better resists manipulation",
    "Log all messages exchanged between agents in tamper-evident storage, and have the security team review the finance agent's inbound messages every month",
    "Have the orchestrator allow-list agent-to-agent paths and validate messages, so low-trust agents can't directly instruct high-privilege ones"
   ],
   "correct": 3,
   "explanation": "Orchestration-level guardrails control which agents can communicate and validate what passes between them. That cuts the path by which injected web content reaches a payment-capable agent. Shared prompts and bigger models are in-model defenses that can be bypassed. Monthly log review is detection long after the fact.",
   "subtopic": "4.4"
  },
  {
   "question": "Pre-launch load testing shows that at peak traffic the guardrail service builds a queue, and the gateway's timeout handler then sends requests to the model unfiltered. What is the BEST action?",
   "options": [
    "Accept the behavior, since peak traffic is rare and short",
    "Disable the guardrail during announced peak periods to protect user experience",
    "Raise the gateway timeout without limit so requests always wait for the guardrail",
    "Change the timeout behavior to fail closed, scale or tune the guardrail service, and repeat the load test"
   ],
   "correct": 3,
   "explanation": "Load testing has revealed a fail-open path that attackers could trigger on purpose with traffic, so it must fail closed, be given enough capacity, and be retested. Accepting or disabling at peak creates a predictable bypass. Unlimited timeouts tie up resources and cause cascading failures.",
   "subtopic": "4.4"
  },
  {
   "question": "When functionally testing a new content filter for an internal AI assistant, why should the team measure false positives as well as false negatives?",
   "options": [
    "False positives show how many real attacks the filter missed, which is the main figure security leadership needs to judge whether the filter is effective",
    "False positives are the only measure regulators require for content filters",
    "Measuring false positives removes the need for red-team testing",
    "Over-blocking degrades usefulness and drives users to unsanctioned tools, so both error rates show whether the control works"
   ],
   "correct": 3,
   "explanation": "Functional testing should confirm that the control blocks what it should and allows legitimate use. An over-blocking filter gets disabled or bypassed, which creates shadow AI. Missed attacks are false negatives. No regulation makes false positives the sole metric, and measuring them complements red teaming rather than replacing it.",
   "subtopic": "4.4"
  },
  {
   "question": "During stress testing, malformed JSON from the model makes a tool wrapper throw an exception. The application returns a full stack trace to the user, including the system prompt and an internal hostname. What does this MOST clearly indicate?",
   "options": [
    "The model needs fine-tuning so it always produces valid JSON",
    "The stress test exceeded realistic conditions and the result can be discarded",
    "Exception handling fails insecurely: errors should be caught, users given a generic message, and details logged internally",
    "The system prompt should be shortened so less of it appears in error output"
   ],
   "correct": 2,
   "explanation": "Stress and exception testing exists to find failure paths that leak information or bypass controls, and this one discloses hidden context and infrastructure details. Better JSON output helps but doesn't fix the unsafe handler. Malformed output does happen in production. Shortening the prompt still leaks it.",
   "subtopic": "4.4"
  },
  {
   "question": "An inventory of an AI platform finds about 4,000 identities: 300 employees, 2,900 service accounts, 600 API keys and 200 agent identities. Many service accounts have no recorded owner. Security wants to apply controls in proportion to risk. What should be done FIRST?",
   "options": [
    "Enforce MFA on all 4,000 identities within 30 days",
    "Classify each identity by type (human, workload, agent, tool), assign an accountable owner and set a risk tier",
    "Delete every service account without a recorded owner, since unowned identities are the highest risk, and let teams request replacements if something breaks",
    "Rotate all 600 API keys immediately"
   ],
   "correct": 1,
   "explanation": "Proportionate controls depend on knowing what each identity is and who is accountable for it, so classification and ownership come first. MFA doesn't apply to most non-human identities. Bulk deletion risks breaking production with no analysis. Rotation without ownership just recreates unowned secrets.",
   "subtopic": "4.5"
  },
  {
   "question": "Five automation agents share one service account to call a payments API. After a fraudulent payment, investigators can't tell which agent made it or on whose behalf. What is the BEST architectural fix?",
   "options": [
    "Keep the shared account, but turn on verbose API request logging that captures the source host, process ID and full payload of every payment call",
    "Change the shared account's password every week",
    "Give each agent instance its own identity and use delegated tokens recording agent and user, logged tamper-evidently",
    "Require the agents to include their name in a free-text field of each request"
   ],
   "correct": 2,
   "explanation": "Non-repudiation needs distinct, authenticated identities, a delegation record and logs that can't be quietly altered. More verbose logs of a shared identity still can't attribute actions. Password rotation doesn't distinguish users. A self-asserted name field can be forged.",
   "subtopic": "4.5"
  },
  {
   "question": "Why is delegation generally preferred over impersonation when an agent uses RFC 8693 token exchange to act for a user?",
   "options": [
    "Impersonation is not supported by RFC 8693, so delegation is the only option",
    "Delegation automatically gives the agent all of the user's permissions",
    "Delegation removes the need for the user to consent to the agent's access",
    "Delegation keeps the agent's own identity in the token alongside the user's, so actions remain attributable to both"
   ],
   "correct": 3,
   "explanation": "In delegation semantics the actor is recorded (the 'act' claim), whereas impersonation makes the actor indistinguishable from the subject and weakens accountability. RFC 8693 supports both. Neither semantics dictates the permission set, and consent requirements still apply.",
   "subtopic": "4.5"
  },
  {
   "question": "A batch scoring service in Kubernetes calls an internal feature store. Which authentication method is BEST?",
   "options": [
    "Workload identity, such as SPIFFE certificates or cloud workload identity, giving short-lived, auto-rotated credentials over mTLS",
    "An API key generated with high entropy, stored as an encrypted Kubernetes secret, mounted only into the scoring pod and rotated every year",
    "A service account username and password kept in a ConfigMap",
    "An IP allow-list for the cluster's pod address range"
   ],
   "correct": 0,
   "explanation": "Workload identity ties credentials to the attested workload, rotates them automatically, and supports mutual authentication. A yearly-rotated key is long-lived and bearer-only. A password in a ConfigMap is a plaintext secret. IP allow-listing authenticates a network location, not a workload.",
   "subtopic": "4.5"
  },
  {
   "question": "Which OAuth 2.0 grant is designed for a service authenticating as itself, with no user involved?",
   "options": [
    "Authorization code grant with PKCE",
    "Device authorization grant",
    "Client credentials grant",
    "Refresh token grant"
   ],
   "correct": 2,
   "explanation": "The client credentials grant is for machine-to-machine calls in which the client is the resource owner. Authorization code with PKCE and the device grant both involve a user authorizing the client. A refresh token renews an existing grant and doesn't establish the service's identity on its own.",
   "subtopic": "4.5"
  },
  {
   "question": "Data scientists use a third-party hosted notebook service with local usernames and passwords. A contractor whose engagement ended three months ago still had a working account and used it to reach a GPU project with customer data. What is the BEST long-term control?",
   "options": [
    "Federate the notebook service to the corporate IdP with SSO, phishing-resistant MFA and automated deprovisioning",
    "Enforce stronger password complexity and 90-day expiry on notebook accounts",
    "Run a manual quarterly review of all notebook accounts against HR termination records, and disable any account that no longer has an active employee or contractor",
    "Require users to connect through the corporate VPN before logging in"
   ],
   "correct": 0,
   "explanation": "Federation makes the corporate IdP the single source of truth, so termination disables access everywhere automatically, and MFA protects the login. Password rules don't address leavers. Quarterly reviews leave gaps of months. A VPN requirement doesn't revoke the account itself.",
   "subtopic": "4.5"
  },
  {
   "question": "A training pipeline running in cloud A must write checkpoints to storage in cloud B. Which approach is MOST secure?",
   "options": [
    "Create a long-lived access key in cloud B and store it in cloud A's secrets manager",
    "Make the cloud B bucket writable from cloud A's egress IP addresses",
    "Create a shared administrator account used by both cloud environments",
    "Workload identity federation: exchange cloud A's workload identity token for short-lived cloud B credentials scoped to the target bucket"
   ],
   "correct": 3,
   "explanation": "Federation removes stored long-lived secrets and issues narrowly scoped, short-lived credentials based on verified workload identity. A stored key, even in a secrets manager, is a long-lived secret to leak. IP-based trust and shared admin accounts are weak and over-privileged.",
   "subtopic": "4.5"
  },
  {
   "question": "A developer places a database connection string, including the password, in an agent's system prompt so the agent can run queries. What is the BEST remediation?",
   "options": [
    "Add an instruction telling the model never to reveal the connection string",
    "Remove it, rotate the exposed password, and have the harness broker a short-lived credential at tool-call time",
    "Encrypt the system prompt at rest in the application's configuration store with a customer-managed key, and restrict who can read the configuration",
    "Move the connection string to the end of the system prompt, where it is less likely to be echoed"
   ],
   "correct": 1,
   "explanation": "Anything in the prompt can be extracted (Hidden Context Exposure), so secrets don't belong there. Credentials should be injected by the harness outside the model's context, and the exposed one rotated. Instructions and placement don't prevent extraction. Encrypting at rest doesn't help, because the model receives the plaintext.",
   "subtopic": "4.5"
  },
  {
   "question": "Where should the private key used to sign production model artifacts BEST be stored?",
   "options": [
    "As a protected CI/CD secret variable available to all pipelines",
    "In an encrypted file in the model repository, with the passphrase held by the ML lead",
    "On the release engineer's laptop, which uses full-disk encryption",
    "In an HSM or cloud KMS as a non-exportable key, with signing permission limited to the release pipeline identity"
   ],
   "correct": 3,
   "explanation": "Non-exportable keys in an HSM or KMS can't be copied, and tight signing permissions mean only the approved pipeline can sign. A CI secret available to every pipeline, an encrypted file in a repository, or a laptop all let the key be extracted or misused, which would let an attacker sign malicious models.",
   "subtopic": "4.5"
  },
  {
   "question": "A sales copilot acts on behalf of sales reps. Each rep can read and write only their own accounts. The copilot's service identity can read every account in the CRM and send email. A rep asks for a summary of all accounts in the region, and the copilot returns details from accounts the rep isn't entitled to see. What is the root cause, and what is the BEST fix?",
   "options": [
    "The copilot is using its own broad permissions. Issue per-request delegated tokens limited to the intersection of the rep's and copilot's scopes",
    "The output lacks filtering. Add an output filter that removes customer names, revenue figures and contact details for any account not assigned to the requesting rep",
    "The copilot's scope is too wide. Make it read-only across all CRM accounts",
    "The users are misusing the copilot. Train reps not to ask region-wide questions"
   ],
   "correct": 0,
   "explanation": "The copilot acts with its own service privileges instead of the user's, which is a confused deputy pattern. Delegated, intersected scopes make the copilot unable to exceed the rep's rights. Output filtering is partial and easy to evade. Read-only still exposes every account. Training users doesn't fix authorization.",
   "subtopic": "4.6"
  },
  {
   "question": "In a finance automation, one agent creates new vendor records and another pays approved invoices. Both run under the same service identity. What is the MOST significant risk?",
   "options": [
    "A single compromised identity could create a fictitious vendor and pay it, defeating separation of duties",
    "The two agents may compete for the same API rate limit",
    "Audit logs will show a higher volume of activity for one identity",
    "The agents may use different models, giving inconsistent results"
   ],
   "correct": 0,
   "explanation": "Vendor creation and payment are a classic SoD pair. Putting both under one identity means one compromise, or one injected instruction, can complete the whole fraud. Rate-limit contention, log volume and model consistency are minor operational issues by comparison.",
   "subtopic": "4.6"
  },
  {
   "question": "A company runs dozens of agents and tools across business units, each with its own hard-coded authorization checks that frequently disagree. What is the BEST approach?",
   "options": [
    "Create additional, more specific RBAC roles in each application to cover the gaps, and document the role definitions in a shared catalog for all teams",
    "Describe the authorization rules in each agent's system prompt",
    "Run a quarterly review of each application's authorization code",
    "Move to policy-based access control: centrally managed policy-as-code evaluated by a decision point on each tool call"
   ],
   "correct": 3,
   "explanation": "PBAC centralizes and versions policy so every enforcement point gets consistent, auditable decisions. More local roles add to the sprawl. Prompts are not an enforcement mechanism. Quarterly reviews find inconsistencies but leave them in place between reviews.",
   "subtopic": "4.6"
  },
  {
   "question": "An infrastructure agent occasionally needs to restart production databases during incidents. Which access approach is BEST?",
   "options": [
    "A permanent database administrator role, with every action written to an immutable audit log and reviewed by the DBA team the next business day",
    "Access to a shared break-glass account whenever it detects an incident",
    "No access at all, with every restart done manually by on-call staff",
    "Just-in-time elevation: a time-bound, approved privilege for the specific action that expires automatically"
   ],
   "correct": 3,
   "explanation": "JIT removes standing privilege while still allowing the occasional need, with approval and automatic expiry. A permanent admin role is standing privilege that a hijacked agent could abuse. Break-glass accounts are for human emergencies and shouldn't be handed to an agent. Banning access entirely may be safe but needlessly gives up the agent's legitimate value.",
   "subtopic": "4.6"
  },
  {
   "question": "Which set of controls BEST defines an execution boundary for a web-browsing research agent?",
   "options": [
    "A system prompt describing which websites the agent should prefer",
    "Logging of every URL visited for weekly review",
    "A larger context window so the agent can evaluate pages more carefully",
    "Allow-listed domains, no authenticated sessions or stored cookies, writes confined to a scratch workspace, and restricted egress"
   ],
   "correct": 3,
   "explanation": "An execution boundary is technically enforced limits on what the agent can reach and change. A prompt describes preferences but doesn't enforce them. URL logging is detection. Context size has no bearing on what the agent is allowed to do.",
   "subtopic": "4.6"
  },
  {
   "question": "A scheduling agent needs only to find free meeting slots in colleagues' calendars. The calendar API offers four scopes: calendar.full, calendar.events.readwrite, calendar.readonly and calendar.freebusy.read. Which scope should be granted?",
   "options": [
    "calendar.readonly",
    "calendar.freebusy.read",
    "calendar.events.readwrite",
    "calendar.full"
   ],
   "correct": 1,
   "explanation": "Free/busy read exposes only availability, which is all the task needs. calendar.readonly exposes meeting titles, attendees and content, which goes beyond the need even though it is read-only. Read-write and full scopes would let a manipulated agent change or delete events.",
   "subtopic": "4.6"
  },
  {
   "question": "An orchestrator agent holds a token with broad scopes across HR, finance and IT systems. It spawns sub-agents for individual tasks and hands each one its own token. One sub-agent processes an external candidate's resume that contains an injected instruction, and uses the token to query payroll data. What is the BEST control to prevent this?",
   "options": [
    "Scan all resumes for prompt-injection patterns before processing",
    "Shorten the lifetime of every sub-agent token, so that a misused token expires within a few minutes",
    "Down-scope at each delegation hop: each sub-agent gets its own identity and an exchanged token with only the scopes its task needs",
    "Alert the security team in real time whenever payroll data is queried by any agent identity, and automatically suspend the orchestrator if an alert fires"
   ],
   "correct": 2,
   "explanation": "The harm comes from over-delegation: a low-trust sub-agent held full orchestrator privileges. Per-hop down-scoping limits the blast radius of any injected sub-agent. Scanning resumes is a bypassable filter. Alerting detects after access. A shorter lifetime narrows the window but keeps the excessive scope.",
   "subtopic": "4.6"
  },
  {
   "question": "A compromised agent sends forged messages to peer agents, claiming to be the orchestrator and instructing them to export customer records. Which risk from the OWASP Top 10 for Agentic Applications does this BEST illustrate, and what is the key control?",
   "options": [
    "Memory & Context Poisoning: clear all agents' long-term memory after each session",
    "Insecure Inter-Agent Communication: mutually authenticate agents and integrity-protect their messages so peers can verify the sender",
    "Human-Agent Trust Exploitation: require users to confirm every agent message",
    "Agentic Supply Chain Vulnerabilities: re-verify the provenance of all agent frameworks"
   ],
   "correct": 1,
   "explanation": "Spoofed agent-to-agent messages are an inter-agent communication failure, fixed by authenticated identities and signed or integrity-protected messages. Memory poisoning is about corrupted stored context. Human trust exploitation is about manipulating people through agents. Supply-chain risk concerns compromised components, not spoofed messages at runtime.",
   "subtopic": "4.6"
  },
  {
   "question": "A customer chatbot uses an account plugin that supports read, update and close operations. The chatbot only needs to show account balances. What is the BEST way to address the excessive agency?",
   "options": [
    "Keep the plugin and instruct the model never to call update or close",
    "Keep the plugin but require the customer to confirm any close request",
    "Replace the plugin with a tool that exposes only the read-balance operation",
    "Keep the plugin and alert on any update or close call it makes"
   ],
   "correct": 2,
   "explanation": "Excessive agency is best fixed by removing unneeded functionality, so the dangerous operations no longer exist for the model to misuse. Instructions can be overridden. Confirmation helps but still leaves update exposed and relies on the user. Alerting is detection only.",
   "subtopic": "4.6"
  },
  {
   "question": "A marketing-content agent project ended six months ago. An audit finds the agent's service principal still active with write access to the website CMS. Its LLM provider API key is being used every night from an unfamiliar IP address. What should be done FIRST?",
   "options": [
    "Launch an access-review campaign covering all agent identities",
    "Disable the service principal and revoke the API key immediately, then investigate what the nightly activity accessed",
    "Find the former project owner and ask whether the agent is still needed",
    "Add a rate limit to the API key to reduce potential cost"
   ],
   "correct": 1,
   "explanation": "Active use of an orphaned credential from an unknown source is a likely compromise, so contain it first by revoking, then investigate. A review campaign and tracking down the owner are good follow-ups but leave the attacker active. A rate limit reduces cost but allows continued misuse, including of CMS write access.",
   "subtopic": "4.7"
  },
  {
   "question": "An organization expects to deploy hundreds of new agents next year. What is the BEST way to provision their identities?",
   "options": [
    "Let each development team create service accounts in the cloud console as needed",
    "A governed workflow: named owner and purpose, least-privilege template, approval, set expiry, and automatic inventory registration",
    "Clone the identity and role assignments of an existing agent that already has working permissions, so new agents are productive immediately and consistently",
    "Issue each new agent a personal API key belonging to its developer"
   ],
   "correct": 1,
   "explanation": "Provisioning through a governed workflow builds ownership, least privilege, expiry and inventory in from day one. Ad hoc console creation produces orphaned, over-privileged identities. Cloning copies the old agent's excess rights. Developer personal keys break attribution and leave with the developer.",
   "subtopic": "4.7"
  },
  {
   "question": "With limited reviewer time, which identities should receive the MOST frequent access reviews?",
   "options": [
    "High-privilege non-human identities and agents with write access to production or access to sensitive data",
    "Read-only human accounts in the analytics workspace",
    "Service accounts used only in isolated development sandboxes",
    "Identities created most recently, regardless of privilege"
   ],
   "correct": 0,
   "explanation": "Review frequency should follow risk, and powerful NHIs and agents are both high-impact and rarely watched. Read-only accounts and sandbox identities carry lower risk. Recency of creation is not a risk measure.",
   "subtopic": "4.7"
  },
  {
   "question": "An ISPM tool flags that one agent identity holds both the 'create payment' and 'approve payment' permissions. How should this finding be classified and handled?",
   "options": [
    "As a false positive, because agents follow programmed rules and can't commit fraud",
    "As low priority, since the agent's activity is already logged",
    "As a toxic combination violating separation of duties. Split the permissions across separate identities",
    "As acceptable, provided that the agent's model has passed a pre-deployment safety evaluation and all of its payment actions are recorded in an audit log"
   ],
   "correct": 2,
   "explanation": "Holding both halves of an SoD pair lets one compromised or manipulated identity complete a fraudulent transaction, so the permissions must be split. Agents can be manipulated through injection. Logging is detection, not prevention. A safety evaluation doesn't remove the permission conflict.",
   "subtopic": "4.7"
  },
  {
   "question": "The AI platform's usage dashboard shows one internal application's token consumption up tenfold this month. All six teams that use the application share a single API key. What is the MAIN problem, and what is the BEST fix?",
   "options": [
    "Usage can't be attributed. Issue separate identities or keys per team or application, with token accounting and quotas for each",
    "The model is inefficient. Switch to a model that uses fewer tokens per answer",
    "The dashboard is inaccurate. Recalibrate the usage metering",
    "Costs are too high. Set an organization-wide monthly budget cap"
   ],
   "correct": 0,
   "explanation": "A shared key makes token accounting meaningless, because you can't tell who caused the spike or apply per-identity limits. Separate identities restore attribution and enforceable quotas. Switching models or recalibrating dashboards ignores the attribution gap. A global cap would also block the legitimate teams.",
   "subtopic": "4.7"
  },
  {
   "question": "An agent session holding a user's delegated token is still running 72 hours after the user logged off, polling a document repository. What is the BEST control?",
   "options": [
    "Let the session continue, since the user originally authorized it",
    "Reduce the agent's polling frequency to lower resource use",
    "Enforce idle and absolute time-outs for agent sessions and delegated tokens, requiring re-authorization to continue",
    "Log the session's activity for review at the next access recertification"
   ],
   "correct": 2,
   "explanation": "Session time-outs bound how long delegated authority persists without the user. That limits the window for hijacked or runaway agents. Original authorization doesn't justify indefinite access. Less frequent polling and later review don't end the exposure.",
   "subtopic": "4.7"
  },
  {
   "question": "An auditor asks for evidence that rate limits on the organization's LLM gateway actually work. Which evidence is BEST?",
   "options": [
    "Gateway logs of per-identity limit enforcement events matched to configured quotas, with records of alert review",
    "The gateway configuration file and change history showing the approved rate-limit settings, signed off by the platform owner during the last change review",
    "The vendor's datasheet stating that the gateway supports rate limiting",
    "A policy document requiring rate limits on all AI endpoints"
   ],
   "correct": 0,
   "explanation": "Operating effectiveness is shown by evidence that the control actually triggered as designed and was followed up. A configuration file shows design, not operation. A vendor datasheet shows capability. A policy shows intent.",
   "subtopic": "4.7"
  }
 ],
 "scenarios": [
  {
   "scenario": "Your organization's AI team is building an agent that can book meetings, send emails and look up customer data on behalf of employees. The security team is reviewing how the agent will obtain tokens when it acts for a user. Some employees have broad CRM access, and the agent service account can send email from any mailbox.",
   "question": "Which token design BEST limits the risk of privilege escalation through the agent?",
   "options": [
    "Let the agent use its own service account for all actions, since it is centrally managed and monitored",
    "Pass the user's original SSO access token through to every downstream API the agent calls",
    "Grant the agent a dedicated elevated scope so it never fails partway through a multi-step task",
    "Use token exchange so that each request gets a short-lived token recording the agent as actor, with scopes limited to the intersection of the user's rights and the agent's approved scopes"
   ],
   "correct": 3,
   "explanation": "Delegated, intersected and short-lived tokens that record the actor (the RFC 8693 'act' claim) mean the agent can't exceed either party's rights and every action stays attributable. RFC 8693 supplies the mechanism. The intersection is enforced by authorization-server policy. The service account option lets users reach data through the agent that they couldn't reach themselves (confused deputy). Passing the user's token through breaks audience binding. An elevated agent scope is excessive agency by design.",
   "domains": [
    "domain4"
   ]
  },
  {
   "scenario": "A financial services company is deploying an AI chatbot to help customers with account inquiries. The chatbot connects to a banking API through a plugin that can view balances and transactions, update contact details and initiate transfers. The product requirement is inquiry-only.",
   "question": "Which OWASP risk is MOST relevant, and what is the BEST first mitigation?",
   "options": [
    "Excessive Agency: replace the plugin with a read-only tool limited to balance and transaction lookups",
    "Unbounded Consumption: add per-customer rate limits to the chatbot endpoint",
    "Excessive Agency: keep the plugin but instruct the model never to initiate transfers",
    "Sensitive Information Disclosure: add an output filter that masks account numbers, balances and transaction counterparties in every response"
   ],
   "correct": 0,
   "explanation": "Giving an inquiry-only chatbot update and transfer functions is Excessive Agency in the OWASP Top 10 for LLM Applications. The strongest fix removes the unneeded functionality and permissions. Prompt instructions can be overridden by injection. Rate limits and output masking address other risks and leave the dangerous capabilities in place.",
   "domains": [
    "domain4",
    "domain5"
   ]
  }
 ],
 "flashcards": [
  {
   "front": "What does Zero Trust mean for AI agents and tools?",
   "back": "No implicit trust from network location. Every model, agent and tool call is authenticated and authorized per request based on identity and context (NIST SP 800-207)."
  },
  {
   "front": "Privacy-by-design in a RAG system?",
   "back": "Minimize and redact personal data before embedding, and filter retrieval by the caller's entitlements. GDPR Art. 25: data protection by design and by default."
  },
  {
   "front": "Secure defaults for agent frameworks?",
   "back": "Tools disabled until explicitly enabled, deny-by-default egress, authentication required, logging on, fail closed."
  },
  {
   "front": "Top threats to a vector database?",
   "back": "Cross-tenant leakage, embedding inversion, tampering, unauthenticated admin APIs. Controls: per-tenant namespaces, metadata access filters, encryption, network restriction."
  },
  {
   "front": "Seven layers of CSA MAESTRO?",
   "back": "1 Foundation Models, 2 Data Operations, 3 Agent Frameworks, 4 Deployment and Infrastructure, 5 Evaluation and Observability, 6 Security and Compliance (vertical), 7 Agent Ecosystem."
  },
  {
   "front": "Hosted vs self-managed model: key trade-off?",
   "back": "Hosted: fast and provider-patched, but data leaves your boundary and you depend on contract terms. Self-managed: full control, but you own patching, hardening and capacity."
  },
  {
   "front": "MCP authorization: the server's role and key rules?",
   "back": "The MCP server is an OAuth 2.1 resource server. It publishes Protected Resource Metadata (RFC 9728), validates that tokens were issued for it (RFC 8707 resource/audience), and must not pass tokens through. STDIO servers use credentials from the environment."
  },
  {
   "front": "What is an A2A Agent Card?",
   "back": "JSON metadata an agent publishes (by convention at /.well-known/agent-card.json) describing its skills, endpoint and security schemes. It may be JWS-signed. Verify it before trusting the agent."
  },
  {
   "front": "Unbounded Consumption (OWASP LLM risk)?",
   "back": "Uncontrolled resource use: DoS, denial of wallet, extraction by volume. Controls: per-identity quotas, length caps, rate limits, throttling, budget alerts."
  },
  {
   "front": "Isolated accelerator capacity options (strongest first)?",
   "back": "Dedicated single-tenant GPUs (with confidential computing), then hardware partitioning such as MIG, then time-slicing with memory clearing."
  },
  {
   "front": "Physical concerns specific to AI racks?",
   "back": "Very high power density and heat. Redundant power, liquid or high-capacity cooling, locked racks, clean-agent or pre-action fire suppression."
  },
  {
   "front": "Why avoid pickle for model files?",
   "back": "Loading pickle can execute arbitrary code. Use safetensors or another data-only format, and verify signatures."
  },
  {
   "front": "What makes a pipeline gate a real control?",
   "back": "It is automated and enforced: promotion is blocked unless the checks pass (data validation, signature and provenance, evaluation thresholds, independent approval)."
  },
  {
   "front": "Why track fine-tuning lineage?",
   "back": "To find which models used a given dataset version (poisoning, consent withdrawal, erasure) and to make targeted unlearning possible."
  },
  {
   "front": "What is SISA training?",
   "back": "Sharded, Isolated, Sliced, Aggregated: data is split into shards with separate sub-models, so erasure needs retraining only the affected shard."
  },
  {
   "front": "What is context boundary validation?",
   "back": "Separating trusted instructions from untrusted retrieved or tool content, and checking that context stays within the user's entitlements."
  },
  {
   "front": "Harness vs system-prompt guardrails?",
   "back": "The harness is deterministic code outside the model (tool allow-lists, argument validation, budgets, approvals), so it holds even when the model is fooled. Prompts are only suggestions."
  },
  {
   "front": "Fail secure for guardrails?",
   "back": "If a guardrail service fails or times out, block or hold the request. Never pass it through unfiltered."
  },
  {
   "front": "Human vs non-human identities?",
   "back": "NHIs are workloads, services, pipelines, tools and agents. Agents need their own identity plus a link to the delegating human."
  },
  {
   "front": "RFC 8693 delegation vs impersonation?",
   "back": "Delegation keeps the actor visible (the 'act' claim), so actions are attributable to both agent and user. Impersonation makes the actor indistinguishable from the subject."
  },
  {
   "front": "What do sender-constrained tokens prevent?",
   "back": "Replay of stolen tokens. Examples: mTLS certificate-bound tokens (RFC 8705) and DPoP (RFC 9449)."
  },
  {
   "front": "Best way to give an agent a secret?",
   "back": "Never in the prompt or code. The harness brokers a short-lived credential from a vault at tool-call time, so the model never sees it."
  },
  {
   "front": "RBAC vs ABAC vs PBAC?",
   "back": "RBAC: by role (coarse). ABAC: by attributes of subject, resource, action and environment (fine-grained). PBAC: centrally managed policy-as-code evaluated at runtime."
  },
  {
   "front": "How do you prevent over-delegation between agents?",
   "back": "Down-scope at every delegation hop: each sub-agent gets its own identity and an exchanged token with only the scopes it needs."
  },
  {
   "front": "OWASP Agentic Top 10 (2026), ASI01–ASI10?",
   "back": "Agent Goal Hijack, Tool Misuse and Exploitation, Identity and Privilege Abuse, Agentic Supply Chain Vulnerabilities, Unexpected Code Execution (RCE), Memory & Context Poisoning, Insecure Inter-Agent Communication, Cascading Failures, Human-Agent Trust Exploitation, Rogue Agents."
  },
  {
   "front": "What is ISPM?",
   "back": "Identity Security Posture Management: continuous discovery of identity risks such as dormant accounts, over-privileged NHIs, missing MFA, long-lived keys and toxic permission combinations."
  },
  {
   "front": "Token accounting, rate limits, session time-outs: why audit them?",
   "back": "They attribute AI usage and cost to identities, reveal abuse, enforce quotas, and limit how long hijacked sessions can act."
  }
 ],
 "glossary": [
  {
   "term": "Non-Human Identity (NHI)",
   "definition": "An identity used by software rather than a person: workloads, services, pipelines, tools, API keys and AI agents. NHIs need owners, least privilege and lifecycle management like human accounts."
  },
  {
   "term": "Agent Card (A2A)",
   "definition": "JSON metadata an A2A agent publishes, conventionally at /.well-known/agent-card.json, describing its skills, endpoint and supported security schemes. It may be digitally signed (JWS)."
  },
  {
   "term": "A2A (Agent2Agent Protocol)",
   "definition": "An open protocol that lets agents from different vendors discover each other through Agent Cards and exchange tasks, messages and artifacts over standard web transports."
  },
  {
   "term": "MCP (Model Context Protocol)",
   "definition": "An open protocol that connects AI applications (hosts and clients) to servers exposing tools, resources and prompts. Remote servers act as OAuth 2.1 resource servers when authorization is used."
  },
  {
   "term": "Token Passthrough",
   "definition": "An anti-pattern in which a server accepts a client's token not issued for it and forwards it to downstream APIs. The MCP specification forbids it because it breaks audience binding and enables confused-deputy attacks."
  },
  {
   "term": "Confused Deputy",
   "definition": "A privileged component tricked into using its own authority on behalf of a less-privileged caller, for example an agent using its broad service permissions to fetch data the user may not see."
  },
  {
   "term": "RFC 8693",
   "definition": "OAuth 2.0 Token Exchange: a client trades a subject token (and optionally an actor token) for a new token, supporting delegation (actor recorded in the 'act' claim) or impersonation. Scope policy is up to the authorization server."
  },
  {
   "term": "Sender-Constrained Token",
   "definition": "An access token bound to a key held by the legitimate client (mTLS per RFC 8705, or DPoP per RFC 9449), so a stolen copy cannot be replayed."
  },
  {
   "term": "Workload Identity",
   "definition": "Short-lived, automatically issued credentials tied to an attested workload (for example SPIFFE/SPIRE SVIDs or cloud workload identity federation), replacing static secrets."
  },
  {
   "term": "Excessive Agency",
   "definition": "An OWASP Top 10 for LLM Applications risk: an LLM-based system has more functionality, permissions or autonomy than its task needs, so manipulated output can cause damaging actions."
  },
  {
   "term": "Unbounded Consumption",
   "definition": "An OWASP Top 10 for LLM Applications risk covering uncontrolled resource use by an LLM application, including denial of service, denial of wallet and model extraction by volume."
  },
  {
   "term": "Agent Harness",
   "definition": "The deterministic code around a model that defines available tools, validates arguments, enforces budgets and approvals, and brokers credentials. It is the main place to enforce guardrails for autonomous behavior."
  },
  {
   "term": "Context Boundary Validation",
   "definition": "Controls that keep trusted instructions separate from untrusted context (retrieved documents, tool outputs, files) and check that injected context belongs to the requesting user."
  },
  {
   "term": "Pipeline Gate",
   "definition": "An automated, enforced checkpoint in an ML pipeline that blocks promotion unless criteria pass, such as data validation, signature verification, evaluation thresholds and independent approval."
  },
  {
   "term": "Lineage Tracking",
   "definition": "Recording which data versions, base model, code, parameters and approvals produced each model version. It enables impact analysis and targeted unlearning."
  },
  {
   "term": "Just-in-Time (JIT) Access",
   "definition": "Time-bound privilege granted on request and approval, then revoked automatically. It removes standing privilege for administrators and agents."
  },
  {
   "term": "PBAC (Policy-Based Access Control)",
   "definition": "Authorization decided by centrally managed, often code-defined policies evaluated at runtime by a decision point. It gives consistent, auditable decisions across many apps and agents."
  },
  {
   "term": "ISPM (Identity Security Posture Management)",
   "definition": "Continuous assessment of identity configurations and permissions across IdPs, cloud and SaaS to find and prioritize risks such as dormant, orphaned or over-privileged identities."
  },
  {
   "term": "Token Accounting",
   "definition": "Attribution of model token usage and cost to each user, agent and application. It supports quotas, chargeback and abuse detection."
  },
  {
   "term": "MAESTRO",
   "definition": "The Cloud Security Alliance's threat-modeling framework for agentic AI (2025), with seven layers from Foundation Models to Agent Ecosystem plus cross-layer threat analysis."
  }
 ]
};
