// Domain 3: AI Data Management, Privacy & Model Security: study content (original, written for this site)
window.STUDY_DATA = window.STUDY_DATA || {};
window.STUDY_DATA.domain3 = {
 "knowledgeChecks": [
  {
   "id": "kc-d3-1",
   "question": "A privacy team needs a technique that adds calibrated noise so that the published statistics or trained model provably reveal little about any single individual. Which technique fits?",
   "options": [
    {
     "text": "Data anonymization",
     "explanation": "Incorrect. Anonymization removes or generalizes identifiers but gives no formal, measurable guarantee, and poorly anonymized data can be re-identified through linkage."
    },
    {
     "text": "Data masking",
     "explanation": "Incorrect. Masking hides values from viewers (for example, showing only the last four digits). It provides no statistical guarantee about what aggregate outputs reveal."
    },
    {
     "text": "Differential privacy",
     "explanation": "Correct! Differential privacy adds calibrated noise so that any one person's data has a mathematically bounded effect on the output. The privacy-loss parameter ε sets the strength (see NIST SP 800-226)."
    },
    {
     "text": "Tokenization",
     "explanation": "Incorrect. Tokenization swaps values for surrogates held in a vault. It is reversible by the vault holder and offers no protection for aggregate outputs."
    }
   ],
   "correct": 2
  },
  {
   "id": "kc-d3-2",
   "question": "An attacker plants training samples so that a model behaves normally except when a specific trigger pattern appears in the input, at which point it produces the attacker's chosen output. What is this called?",
   "options": [
    {
     "text": "Model extraction",
     "explanation": "Incorrect. Model extraction copies a model's functionality by querying it. It does not change training data."
    },
    {
     "text": "Membership inference",
     "explanation": "Incorrect. Membership inference determines whether a specific record was in the training set. It does not implant behaviour."
    },
    {
     "text": "Evasion attack",
     "explanation": "Incorrect. Evasion crafts inputs at inference time to fool an unmodified model. No trigger is planted during training."
    },
    {
     "text": "Backdoor poisoning",
     "explanation": "Correct! Backdoor poisoning implants a hidden trigger during training. Clean inputs behave normally, so standard accuracy tests usually miss it."
    }
   ],
   "correct": 3
  },
  {
   "id": "kc-d3-3",
   "question": "A team signs model artifacts on the build server. To BEST detect tampering that happens later in storage or during distribution, when should the signature and hash also be verified?",
   "options": [
    {
     "text": "Only on the build server, at the moment the artifact is first signed and before it is pushed to the registry",
     "explanation": "Incorrect. That check happens before the risky stages (storage, transfer, deployment), so later tampering goes undetected."
    },
    {
     "text": "At load time in the serving environment, immediately before the model is used",
     "explanation": "Correct! Verifying at the point of use catches any modification made after signing, whether in the registry, in transit or on the host. Build-time checks alone cannot see later tampering."
    },
    {
     "text": "During the scheduled annual model audit, when all production artifacts are re-hashed and compared",
     "explanation": "Incorrect. Periodic audits are too infrequent and would let a tampered model serve traffic for months."
    },
    {
     "text": "After each inference completes",
     "explanation": "Incorrect. Verifying after use is too late, because the tampered model has already produced output."
    }
   ],
   "correct": 1
  },
  {
   "id": "kc-d3-4",
   "question": "A bank wants to use loan application data to fine-tune a new credit model. Who should approve this new use of the data?",
   "options": [
    {
     "text": "The information (data) owner",
     "explanation": "Correct! The owner is accountable for the data and decides permitted uses, including training. Others implement that decision."
    },
    {
     "text": "The data custodian",
     "explanation": "Incorrect. The custodian operates technical controls such as storage, backup and encryption, but does not decide how data may be used."
    },
    {
     "text": "The data steward",
     "explanation": "Incorrect. The steward manages quality, metadata and definitions day to day, applying the owner's policy rather than setting it."
    },
    {
     "text": "The ML engineer building the model",
     "explanation": "Incorrect. The requester should not approve their own use. That would also violate separation of duties."
    }
   ],
   "correct": 0
  },
  {
   "id": "kc-d3-5",
   "question": "Hundreds of working self-encrypting SSDs from an AI training cluster must be sanitized quickly before they leave the organization. Which method is MOST appropriate?",
   "options": [
    {
     "text": "Multiple-pass overwriting of every drive with random patterns, followed by a read-back verification pass",
     "explanation": "Incorrect. Overwriting is slow and unreliable on flash because of wear-levelling and over-provisioned areas the host cannot address."
    },
    {
     "text": "Cryptographic erase with verification that the media encryption keys are destroyed",
     "explanation": "Correct! NIST SP 800-88 Rev. 2 treats cryptographic erase as a purge technique when all data was encrypted and the keys are verifiably destroyed. It is fast and reliable on dense flash."
    },
    {
     "text": "Quick-formatting each drive",
     "explanation": "Incorrect. Formatting only rewrites file-system structures. The data remains recoverable."
    },
    {
     "text": "Deleting the training files through the operating system",
     "explanation": "Incorrect. Deleting files does not sanitize media. The data blocks remain."
    }
   ],
   "correct": 1
  },
  {
   "id": "kc-d3-6",
   "question": "Which control MOST effectively ensures that only reviewed and approved model versions reach production?",
   "options": [
    {
     "text": "A model card published for each model",
     "explanation": "Incorrect. Model cards document intended use and limitations, but they do not enforce what gets deployed."
    },
    {
     "text": "A signed policy memo instructing every team to obtain written approval from the governance board before deploying any model",
     "explanation": "Incorrect. A policy without technical enforcement is easy to bypass under deadline pressure."
    },
    {
     "text": "An approved model registry enforced by the deployment pipeline, which refuses unregistered or unsigned artifacts",
     "explanation": "Correct! An enforced registry with signature checks gives a single source of truth and technically blocks unapproved models."
    },
    {
     "text": "Monthly drift monitoring of production models",
     "explanation": "Incorrect. Monitoring detects problems after deployment. It does not stop an unapproved model being deployed."
    }
   ],
   "correct": 2
  },
  {
   "id": "kc-d3-7",
   "question": "A team wants to adopt a popular open-weight model from a public model hub. What should they do FIRST?",
   "options": [
    {
     "text": "Verify the publisher and artifact integrity, review licence and provenance, and evaluate the model in an isolated environment",
     "explanation": "Correct! Treat third-party models as untrusted until provenance, integrity and behaviour have been checked. Unsafe formats and backdoors are known supply chain risks."
    },
    {
     "text": "Fine-tune it on internal data right away to adapt it",
     "explanation": "Incorrect. Fine-tuning before vetting exposes internal data to an unverified artifact and may not remove inherited backdoors."
    },
    {
     "text": "Rely on its high download count as evidence of safety",
     "explanation": "Incorrect. Popularity can be inflated and is not evidence that a model is authentic or safe."
    },
    {
     "text": "Deploy it to production behind a rate limiter and an API gateway, then monitor its outputs closely for problems",
     "explanation": "Incorrect. Rate limiting addresses availability and extraction, not a compromised or backdoored model."
    }
   ],
   "correct": 0
  }
 ],
 "quiz": [
  {
   "question": "In a mature data governance program, which role is MOST likely responsible for maintaining data quality rules, business definitions and lineage metadata for a training dataset on a day-to-day basis?",
   "options": [
    "Information owner",
    "Data custodian",
    "Data steward",
    "Data protection officer"
   ],
   "correct": 2,
   "explanation": "The data steward carries out governance day to day: quality rules, metadata, definitions and lineage. The information owner is accountable and sets policy but does not maintain metadata. The custodian runs technical controls such as storage, backup and encryption. A DPO advises on and monitors GDPR compliance and does not curate datasets.",
   "subtopic": "3.1"
  },
  {
   "question": "Which statement BEST distinguishes data provenance from data lineage?",
   "options": [
    "Provenance applies only to personal data, whereas lineage applies to every dataset used anywhere in AI training pipelines",
    "Provenance is the cryptographic hash of the dataset, while lineage is the access control list that governs it",
    "They are interchangeable terms that both describe the retention schedule applied to a training dataset",
    "Provenance captures origin and terms of collection; lineage captures later transformations and flows"
   ],
   "correct": 3,
   "explanation": "Provenance covers origin: source, licence, collection method and consent. Lineage traces the transformations, joins and downstream models that came afterwards. Neither is limited to personal data. A hash is an integrity mechanism that can support either record, and an ACL is an access control. Retention is a separate lifecycle control.",
   "subtopic": "3.1"
  },
  {
   "question": "A European retailer stores its customer embeddings in an EU data center operated by a cloud provider headquartered in another country. The legal team worries that a foreign government could compel the provider to produce the data. Which concept BEST describes this concern?",
   "options": [
    "Data residency",
    "Data minimization",
    "Data lineage",
    "Data sovereignty"
   ],
   "correct": 3,
   "explanation": "Sovereignty is about which jurisdiction's laws can reach the data. A provider subject to foreign law can be compelled even when the data sits in the EU. Residency is satisfied here, since the data is physically stored in the EU. Minimization concerns how much data is collected, and lineage concerns transformation history.",
   "subtopic": "3.1"
  },
  {
   "question": "A forensics team must hand a suspected poisoned dataset to outside investigators and may later rely on it in litigation. Which control BEST preserves its evidentiary value?",
   "options": [
    "Hash the dataset on acquisition and record every transfer, holder and access in a signed custody log",
    "Encrypt the dataset with a fresh key, send it to investigators, and email the decryption key separately",
    "Restore the dataset from last night's backup so that investigators receive a clean and complete copy",
    "Convert the dataset to a columnar, read-optimized format so the investigators' analysis runs faster"
   ],
   "correct": 0,
   "explanation": "Chain of custody needs proof that the evidence is unchanged (a hash) and a record of every holder and transfer. Encryption protects confidentiality but does not document custody. Restoring from backup replaces the evidence with a different artifact. Converting the format changes the bytes and breaks hash comparison.",
   "subtopic": "3.1"
  },
  {
   "question": "A company plans to train a model that profiles customers' financial behaviour using large volumes of personal data. Under the GDPR, what should be completed BEFORE processing begins?",
   "options": [
    "A penetration test of the training cluster",
    "A post-deployment bias audit",
    "A Data Protection Impact Assessment",
    "A records-retention review of the data warehouse"
   ],
   "correct": 2,
   "explanation": "GDPR Art. 35 requires a DPIA before processing that is likely to result in high risk, such as systematic profiling with significant effects. A penetration test is a useful security activity but is not the required privacy assessment. A post-deployment audit comes too late. A retention review addresses a different lifecycle concern.",
   "subtopic": "3.1"
  },
  {
   "question": "Why should every record in a training corpus be tagged as real or synthetic?",
   "options": [
    "Because synthetic data becomes legally exempt from all privacy regulations once it has been correctly tagged",
    "So synthetic content is not mistaken for ground truth or fed back into training unchecked",
    "Because tagging allows synthetic records to skip the validation and quality checks applied to real data",
    "Because only real data needs encryption at rest, so tags tell the pipeline which records to encrypt"
   ],
   "correct": 1,
   "explanation": "Tagging lets teams cap the synthetic share, avoid model collapse and judge data reliability. Synthetic data is not automatically exempt from privacy law, because it can leak the records it was derived from. It still needs validation. Encryption requirements depend on classification, not on whether data is real or synthetic.",
   "subtopic": "3.1"
  },
  {
   "question": "A customer's deletion request is approved. The source rows are deleted, but the same text remains in a vector store used for retrieval. Which lifecycle weakness does this reveal?",
   "options": [
    "The collection stage did not capture enough metadata about the customer to locate every record",
    "The archiving stage stored too few historical snapshots to show when the data was removed",
    "Deletion procedures do not cover derived artifacts such as embeddings, caches and backups",
    "The validation stage failed to detect schema errors in the customer's original source rows"
   ],
   "correct": 2,
   "explanation": "The deletion stage must reach every copy and derivative, including embeddings, caches, backups and possibly trained models. Collection metadata and archiving depth do not explain the leftover data. Schema validation concerns data quality, not erasure.",
   "subtopic": "3.1"
  },
  {
   "question": "A team applies differential privacy and is choosing the privacy-loss parameter epsilon (ε). Which statement is accurate?",
   "options": [
    "A larger ε gives a stronger privacy guarantee and also improves accuracy",
    "ε measures encryption strength and has no effect on accuracy",
    "A smaller ε gives a stronger privacy guarantee but usually lowers accuracy",
    "ε only matters for local differential privacy, not for the central model"
   ],
   "correct": 2,
   "explanation": "In differential privacy a smaller ε bounds any one person's influence more tightly, which requires more noise. That is the privacy-utility trade-off NIST SP 800-226 describes. A larger ε weakens the guarantee. ε is not an encryption parameter, and it applies to both the central and local models.",
   "subtopic": "3.2"
  },
  {
   "question": "A mobile app vendor wants usage statistics but does not want to be trusted with any individual's raw data. Which approach BEST fits?",
   "options": [
    "Local differential privacy, where each device adds noise before data is sent",
    "Central differential privacy, where the vendor adds noise after collecting raw data",
    "Pseudonymization of user IDs on the vendor's server",
    "TLS encryption of the raw events in transit"
   ],
   "correct": 0,
   "explanation": "In local DP each device privatizes its own data before transmission, so the collector never sees raw values. Central DP requires trusting the curator with raw data. Pseudonymization on the server still exposes raw data to the vendor. TLS protects data in transit, but the vendor decrypts and sees it.",
   "subtopic": "3.2"
  },
  {
   "question": "A data science team replaces customer names with random IDs and keeps the mapping table in a separate restricted database. How should the resulting training dataset be treated under the GDPR?",
   "options": [
    "As anonymous data that falls entirely outside the GDPR because names have been removed",
    "As special-category data that now requires the explicit consent of every data subject",
    "As personal data, because re-identification remains possible with the mapping table",
    "As public data, since the direct identifiers have been removed and the mapping is restricted"
   ],
   "correct": 2,
   "explanation": "Pseudonymized data is still personal data under the GDPR because the mapping allows re-identification. Only data that cannot reasonably be linked back to a person is anonymous (Recital 26). Removing names does not make the data special-category or public.",
   "subtopic": "3.2"
  },
  {
   "question": "A payments company wants to analyze transaction logs with an ML model while reducing the number of systems in PCI DSS scope. Which technique BEST meets this goal?",
   "options": [
    "Apply dynamic masking only in the analysts' dashboard view",
    "Tokenize primary account numbers so that analytics systems only see surrogate values",
    "Add Gaussian noise to the transaction amounts",
    "Compress the logs before loading them into the analytics cluster"
   ],
   "correct": 1,
   "explanation": "Tokenization replaces PANs with tokens that have no exploitable value outside the vault, so downstream systems can drop out of cardholder-data scope while still joining records. Dynamic masking hides data at display time but the underlying systems still store PAN. Noise on amounts leaves PANs untouched. Compression is not a protection control.",
   "subtopic": "3.2"
  },
  {
   "question": "A US health insurer wants to release a de-identified claims dataset to a research partner for model training. Which approaches does HIPAA recognize for de-identification?",
   "options": [
    "Encrypting the dataset with AES-256 and sharing the decryption key under a non-disclosure agreement",
    "Signing a business associate agreement with the partner, which makes the shared data de-identified",
    "Removing names and Social Security numbers while keeping full dates of service and five-digit ZIP codes",
    "Safe Harbor removal of specified identifiers, or a qualified Expert Determination"
   ],
   "correct": 3,
   "explanation": "HIPAA recognizes two methods: Safe Harbor (removing 18 identifier types) and Expert Determination. Encrypted PHI is still PHI. A BAA governs a vendor relationship but does not de-identify data. Keeping full dates and ZIP codes fails Safe Harbor.",
   "subtopic": "3.2"
  },
  {
   "question": "A company collected customer support chat transcripts to resolve tickets. Marketing now wants to fine-tune a sales-persuasion model on them. Which privacy principle is MOST directly at issue?",
   "options": [
    "Storage limitation",
    "Purpose limitation",
    "Accuracy",
    "Integrity and confidentiality"
   ],
   "correct": 1,
   "explanation": "Reusing data for a new, possibly incompatible purpose is what purpose limitation addresses. The new use needs a compatibility assessment or a new lawful basis. Storage limitation concerns how long data is kept, and accuracy concerns correctness. Integrity and confidentiality concern security of processing, not reuse.",
   "subtopic": "3.2"
  },
  {
   "question": "A regulator confirms that a data subject's erasure request covers a production model trained on their records. Retraining from scratch takes months. Which design choice would have MOST reduced this cost?",
   "options": [
    "Sharded training (such as SISA), so only the affected shard is retrained",
    "Training with a much larger batch size so that each full retraining epoch completes faster",
    "Storing the training data in a different cloud region from the one hosting the production model",
    "Adding a disclaimer to the privacy notice stating that trained models cannot forget data"
   ],
   "correct": 0,
   "explanation": "SISA (Sharded, Isolated, Sliced, Aggregated) training isolates each record's influence in a shard, so unlearning means retraining only that shard. Batch size does not remove a record's influence. Region choice is irrelevant to unlearning. A disclaimer does not satisfy a legal erasure obligation.",
   "subtopic": "3.2"
  },
  {
   "question": "An attacker submits correctly labeled but subtly perturbed images to a crowdsourced dataset so that a later model misclassifies a chosen target. Why is this attack difficult to catch with label audits?",
   "options": [
    "It is an evasion attack, so it only happens at inference time",
    "It is a clean-label poisoning attack, so every label is accurate when audited",
    "It is a membership inference attack, so no data is modified",
    "It is a model extraction attack, so it targets the API rather than the data"
   ],
   "correct": 1,
   "explanation": "Clean-label poisoning keeps labels correct and hides the manipulation in the features, so auditors who check labels find nothing wrong. Evasion manipulates inputs at inference time, not training data. Membership inference and model extraction are privacy and confidentiality attacks that do not modify the training set.",
   "subtopic": "3.3"
  },
  {
   "question": "NIST AI 100-2 distinguishes availability poisoning from targeted poisoning. Which describes availability poisoning?",
   "options": [
    "Corrupting training data to degrade model performance broadly across many inputs",
    "Causing misclassification only for a small set of attacker-chosen inputs",
    "Embedding a trigger that activates attacker-chosen behaviour only when present",
    "Overloading the inference API so legitimate users cannot reach the model"
   ],
   "correct": 0,
   "explanation": "Availability poisoning aims at indiscriminate degradation. Targeted poisoning affects specific chosen samples, and backdoor poisoning relies on a trigger. Overloading the API is a resource-exhaustion attack at inference time, not poisoning, even though it also hurts availability.",
   "subtopic": "3.3"
  },
  {
   "question": "An insurer discovers that a contract labeler relabeled several hundred fraudulent claims as legitimate. Which control would MOST effectively prevent this in the future?",
   "options": [
    "Encrypting the labeling database at rest with customer-managed keys rotated every quarter",
    "Increasing the model's regularization strength so that a few mislabeled records matter less",
    "Requiring longer passwords and multi-factor authentication for every contract labeler account",
    "Separation of duties with independent multi-annotator review and sampled audits"
   ],
   "correct": 3,
   "explanation": "Unauthorized label changes by an insider are best countered by separation of duties, consensus labeling and audits that catch a single person's changes. Encryption at rest does not stop an authorized user from altering labels. Regularization does not address deliberate mislabeling. Stronger passwords address credential theft, not insider abuse.",
   "subtopic": "3.3"
  },
  {
   "question": "What is the PRIMARY security benefit of immutable, hashed dataset versions linked to each trained model version?",
   "options": [
    "Tampering becomes detectable, and teams can trace and roll back to a known-good dataset",
    "Training runs complete faster because unchanged dataset versions are cached between experiments",
    "Personal data in versioned datasets no longer requires a lawful basis because it is immutable",
    "The trained model becomes more resistant to adversarial examples submitted at inference time"
   ],
   "correct": 0,
   "explanation": "Versioning with content hashes makes changes detectable, supports forensic comparison and allows rollback. Caching speed is an operational side effect, not a security benefit. Versioning has no effect on the lawful-basis requirement or on inference-time evasion robustness.",
   "subtopic": "3.3"
  },
  {
   "question": "A company plans to train each new model generation mostly on text produced by its previous model. Which risk is MOST associated with this practice?",
   "options": [
    "Membership inference becomes impossible because no real records remain in later training sets",
    "Data residency violations, because generated text is treated as stored outside the home region",
    "Model collapse, as rare patterns vanish and errors compound",
    "Loss of the model's digital signature, because synthetic data cannot be hashed or signed"
   ],
   "correct": 2,
   "explanation": "Recursive training on model output narrows the distribution and amplifies errors over generations, a phenomenon known as model collapse. It does not make membership inference impossible. Residency depends on location, not data origin, and signatures are applied to artifacts regardless of how they were trained.",
   "subtopic": "3.3"
  },
  {
   "question": "Why are heavily overfitted models more vulnerable to membership inference?",
   "options": [
    "They have fewer parameters, so their weights are easier to steal through the inference API",
    "They behave measurably differently on records they were trained on",
    "They refuse to answer queries about their training data, which itself reveals membership",
    "They are normally trained without access controls, so attackers can read the training set"
   ],
   "correct": 1,
   "explanation": "Membership inference exploits the gap between a model's behaviour on training members and on non-members. Overfitting widens that gap. Parameter count and weight theft concern extraction, not membership inference. Refusal behaviour and access controls are unrelated to the statistical signal the attack uses.",
   "subtopic": "3.3"
  },
  {
   "question": "A CISO asks, \"Where across our cloud accounts does sensitive training data live, and which copies are exposed?\" Which capability BEST answers this question?",
   "options": [
    "Network-based data loss prevention",
    "A web application firewall",
    "A hardware security module",
    "Data Security Posture Management (DSPM)"
   ],
   "correct": 3,
   "explanation": "DSPM continuously discovers and classifies data stores and evaluates their exposure, which is exactly an inventory and posture question. Network DLP inspects data in motion but does not inventory stores. A WAF protects web applications, and an HSM protects keys.",
   "subtopic": "3.4"
  },
  {
   "question": "Why is regular-expression-based DLP alone insufficient for LLM prompts and completions?",
   "options": [
    "LLM traffic is always encrypted end to end, so DLP tools cannot inspect prompts or completions",
    "Sensitive content can be paraphrased, translated or encoded so it no longer matches patterns",
    "Regular expressions cannot process text longer than a few thousand characters, which prompts exceed",
    "Most privacy laws prohibit DLP tools from inspecting prompts that employees send to AI services"
   ],
   "correct": 1,
   "explanation": "Models can restate secrets in forms that pattern matching misses, so semantic or classifier-based inspection is needed as well. The organization terminates its own TLS and can inspect the traffic. Regex has no such length limit. Privacy law does not generally prohibit inspecting an organization's own AI traffic.",
   "subtopic": "3.4"
  },
  {
   "question": "A bank wants to fine-tune a model on customer data in a public cloud so that the data stays protected even from the cloud operator's administrators during processing. Which control BEST addresses this?",
   "options": [
    "Server-side encryption of the storage bucket that holds the training data",
    "TLS 1.3 for every connection between the bank and the cloud provider's API",
    "Confidential computing with attested trusted execution environments",
    "Role-based access control for the bank's own data scientists and engineers"
   ],
   "correct": 2,
   "explanation": "Data in use is protected by hardware TEEs with remote attestation, which shield memory from the host and operator. Storage encryption protects data at rest and TLS protects it in transit, but both leave it in the clear during computation. The bank's RBAC does not restrict the provider's privileged access.",
   "subtopic": "3.4"
  },
  {
   "question": "A regulated firm requires that its cloud AI provider can NEVER access the key material that protects its fine-tuning data, even when the provider's KMS is involved. Which model BEST meets this?",
   "options": [
    "Hold Your Own Key (external key management in the customer's HSM)",
    "Bring Your Own Key, with customer-generated key material imported into the provider's KMS",
    "Provider-managed default encryption keys protected by the provider's own HSM fleet",
    "Annual manual key rotation by the provider, with rotation evidence shared with the customer"
   ],
   "correct": 0,
   "explanation": "With HYOK or external key management the key material stays outside the provider's infrastructure. With BYOK the customer generates the key but imports it into the provider's KMS, so the provider's systems hold it. Provider-managed keys give the customer the least control. Rotation frequency does not change who has access.",
   "subtopic": "3.4"
  },
  {
   "question": "In envelope encryption for large model checkpoint files, what does the key-encryption key (KEK) in the KMS protect?",
   "options": [
    "The checkpoint files directly, byte by byte",
    "The data encryption keys that encrypt the checkpoint files",
    "The TLS certificates of the inference endpoint",
    "The passwords of the data scientists"
   ],
   "correct": 1,
   "explanation": "In envelope encryption, data keys encrypt the bulk data and the KEK in the KMS wraps those data keys, so rotating the KEK does not require re-encrypting terabytes. The KEK does not encrypt the files directly, and it is unrelated to TLS certificates or user passwords.",
   "subtopic": "3.4"
  },
  {
   "question": "Several NVMe drives from a decommissioned training cluster have failed and cannot be powered on. Which sanitization method is MOST appropriate for these drives?",
   "options": [
    "Cryptographic erase through the drive controller",
    "A single-pass overwrite with zeros",
    "Physical destruction such as micro-shredding",
    "Deleting the files and reformatting the drives"
   ],
   "correct": 2,
   "explanation": "A drive that cannot be powered on cannot run a cryptographic erase or an overwrite, so physical destruction to small particles is needed. Cryptographic erase and overwriting both require a working drive. Deleting files and reformatting is not sanitization at all.",
   "subtopic": "3.4"
  },
  {
   "question": "Which information is a model card PRIMARILY intended to communicate?",
   "options": [
    "The cryptographic signature and certificate chain that prove where the model originated",
    "The complete raw training dataset, so that third parties can reproduce the training run",
    "The network topology and hardening configuration of the model-serving infrastructure",
    "Intended and out-of-scope uses, evaluation results and known limitations"
   ],
   "correct": 3,
   "explanation": "Model cards are transparency documents covering purpose, performance across conditions, limitations and ethical considerations. A model card is not proof of origin; signatures and hashes do that. It summarizes training data rather than including it, and infrastructure topology belongs in system documentation.",
   "subtopic": "3.5"
  },
  {
   "question": "A data scientist hard-coded a cloud API key into a notebook used by the model packaging job. Which deployment-pipeline practice BEST prevents this class of problem?",
   "options": [
    "Rotating the notebook server's TLS certificate whenever a new model package is built",
    "Short-lived workload identities, with secrets fetched from a vault at runtime",
    "Recording the API key in the model card so that reviewers know which credential is used",
    "Encrypting the notebook file on the data scientist's laptop with full-disk encryption"
   ],
   "correct": 1,
   "explanation": "Credential management in the pipeline should rely on ephemeral, scoped identities and vault-issued secrets, so that no static keys exist to leak. A TLS certificate does not protect a leaked API key. Documenting a key in a model card discloses it, and laptop encryption still leaves the key in code that is shared and committed.",
   "subtopic": "3.5"
  },
  {
   "question": "A model registry contains files serialized with Python pickle. Which packaging change MOST reduces the risk of code execution when a model is loaded?",
   "options": [
    "Compress the pickle files with gzip so that they cannot be modified without detection",
    "Convert to a weights-only format such as safetensors and block pickle loading",
    "Rename the files with a .bin extension so that loaders treat them as raw tensor data",
    "Store the pickle files in a private bucket that only the ML platform team can write to"
   ],
   "correct": 1,
   "explanation": "Pickle can execute arbitrary code on deserialization. A tensor-only format removes that path. Compression and renaming do not change the deserialization behaviour. A private bucket limits who can upload but does not make loading a malicious or compromised file safe.",
   "subtopic": "3.5"
  },
  {
   "question": "A credit model's input distributions are unchanged, but the relationship between applicant features and default rates has shifted after an economic shock. What is this called?",
   "options": [
    "Data drift",
    "Model inversion",
    "Label flipping",
    "Concept drift"
   ],
   "correct": 3,
   "explanation": "Concept drift is a change in the relationship between inputs and outputs, even when the inputs look the same. Data drift is a change in the input distribution itself. Model inversion is a privacy attack, and label flipping is deliberate mislabeling of training data.",
   "subtopic": "3.5"
  },
  {
   "question": "Compliance needs an audit trail of which users' records an AI assistant retrieved, but the logs must not become a new store of sensitive data. Which approach BEST balances these needs?",
   "options": [
    "Log event metadata with tokenized identifiers in tamper-evident, access-restricted storage",
    "Log the full prompts and all retrieved documents verbatim so that the audit record is complete",
    "Disable logging of retrieval events altogether to avoid creating any new privacy risk",
    "Log only aggregate daily counts of queries, broken down by business unit and assistant"
   ],
   "correct": 0,
   "explanation": "Privacy-preserving audit trails capture who, what, when and why with minimized, pseudonymized content and integrity protection. Verbatim logging copies the sensitive data into the logs. Disabling logging destroys accountability. Aggregate counts cannot answer which records were accessed.",
   "subtopic": "3.5"
  },
  {
   "question": "What is the key difference between model watermarking and model fingerprinting?",
   "options": [
    "Watermarking prevents model extraction through the API, while fingerprinting encrypts the stored weights",
    "Fingerprinting requires retraining the model with a secret trigger set, while watermarking never alters it",
    "Watermarking embeds a deliberate signal; fingerprinting identifies a model from its intrinsic behaviour",
    "They are the same underlying technique, applied to text models and image models respectively"
   ],
   "correct": 2,
   "explanation": "Watermarking is active: the owner inserts a detectable signal. Fingerprinting is passive and derives an identifier from the model's characteristics. Neither prevents extraction or encrypts weights; both are detective controls. Fingerprinting does not require retraining, and neither technique is limited to one modality.",
   "subtopic": "3.6"
  },
  {
   "question": "An image classification API returns the full probability vector for every class. Which change MOST reduces the risk of model extraction while keeping the service useful?",
   "options": [
    "Increase the number of output classes so that each probability reveals less about the model",
    "Publish a detailed model card so that legitimate users have less reason to probe the API",
    "Return only the top label, or coarse confidence, instead of full scores",
    "Move the API to a new domain name and invalidate the old endpoint's DNS records"
   ],
   "correct": 2,
   "explanation": "Full probability vectors give an attacker rich training signal for building a surrogate model. Limiting output detail raises the cost of extraction. Adding classes does not reduce leakage, publishing a model card is unrelated, and changing the domain name provides no protection.",
   "subtopic": "3.6"
  },
  {
   "question": "NIST SP 800-218A includes recommendations for protecting model weights during development. Which practice is consistent with that guidance?",
   "options": [
    "Grant all engineers direct read access to weights so that debugging and incident response are faster",
    "Store the weights together with the training data in one bucket to make traceability easier",
    "Rely on the model card to document which roles are allowed to view or copy the weights",
    "Permit only indirect access to weights and consider preventing all human access"
   ],
   "correct": 3,
   "explanation": "SP 800-218A (tasks PS.1.1 and PS.1.3) recommends indirect-only access to weights, considering preventing human access, and keeping weights separate from training data. Broad direct access contradicts least privilege. Co-locating weights with data contradicts the separation recommendation. A model card is not an access control.",
   "subtopic": "3.6"
  },
  {
   "question": "A model artifact carries a valid digital signature from a known vendor. What does this signature establish?",
   "options": [
    "The artifact came from the signer and has not been altered since signing",
    "The model contains no backdoors or poisoned behaviour",
    "The model's training data was lawfully collected",
    "The model will perform accurately on the organization's data"
   ],
   "correct": 0,
   "explanation": "Signing provides origin authentication and integrity. It says nothing about the model's behaviour, the legality of its training data, or its performance. Those need behavioural evaluation, provenance review and testing. OWASP's Supply Chain guidance notes that signing confirms origin and integrity, not safety.",
   "subtopic": "3.6"
  },
  {
   "question": "During a traffic spike, an AI assistant switches from its large model to a smaller one and serves cached answers for common questions instead of timing out. Which availability concept does this demonstrate?",
   "options": [
    "Graceful degradation",
    "Fail-open access control",
    "Horizontal privilege escalation",
    "Model fingerprinting"
   ],
   "correct": 0,
   "explanation": "Graceful degradation keeps a reduced service running under stress instead of failing outright. Fail-open would mean dropping security checks, which is not what happens here. Privilege escalation and fingerprinting are unrelated concepts.",
   "subtopic": "3.6"
  },
  {
   "question": "A public image dataset is distributed as a list of URLs rather than the images themselves. Which supply chain risk does this create?",
   "options": [
    "The dataset automatically falls under the EU AI Act's list of prohibited AI practices",
    "Models trained on URL-indexed data cannot be digitally signed or hashed afterwards",
    "URLs cannot be labeled under a data classification scheme, so the data stays unclassified",
    "Someone can buy an expired domain and swap the content after curation"
   ],
   "correct": 3,
   "explanation": "URL-indexed datasets can change after curation. Attackers who acquire lapsed domains can serve poisoned content, which is why teams pin versions and verify per-item hashes. Data sourcing does not trigger the Act's prohibited practices, does not prevent signing, and does not stop classification.",
   "subtopic": "3.7"
  },
  {
   "question": "A procurement team wants a machine-readable inventory of a vendor model's components, datasets and dependencies. What should they request?",
   "options": [
    "The vendor's most recent SOC 2 Type II report and its bridge letter",
    "An AI or ML bill of materials (for example CycloneDX or SPDX 3.0)",
    "A model card that describes the model's intended and out-of-scope uses",
    "The vendor's published privacy notice and its data retention schedule"
   ],
   "correct": 1,
   "explanation": "An AIBOM or ML-BOM lists models, datasets, software dependencies and their provenance in a standard machine-readable format. A SOC 2 report covers the vendor's controls, not the components of the model. A model card describes use and performance, and a privacy notice describes personal data handling.",
   "subtopic": "3.7"
  },
  {
   "question": "Before connecting employees to a hosted foundation model API, which contractual term is MOST important for protecting confidential prompts?",
   "options": [
    "A guarantee that the model offers the largest context window available on the market",
    "A volume discount in exchange for committing to a minimum annual token spend",
    "A promise to publish monthly benchmark leaderboard scores for every model version",
    "A commitment that prompts and outputs will not be used for training without consent"
   ],
   "correct": 3,
   "explanation": "Vendor terms that allow training on customer inputs can expose confidential data in future model versions, so data-use restrictions are the key protection. Context window size, pricing and benchmark publication are commercial or performance matters, not confidentiality controls.",
   "subtopic": "3.7"
  },
  {
   "question": "A team downloads a community LoRA adapter to specialize a vetted base model. Why does the adapter need its own supply chain review?",
   "options": [
    "A malicious adapter can add backdoors or harmful behaviour to the vetted base model",
    "Adapters are always distributed as signed executable binaries that run with system privileges",
    "Applying any adapter automatically invalidates the base model's licence and support terms",
    "Adapters are stored in a format that cannot be hashed, signed or scanned by existing tools"
   ],
   "correct": 0,
   "explanation": "Adapters change the model's behaviour, so a poisoned adapter can compromise a trustworthy base model. That is why the OWASP Supply Chain entry lists them as a risk. They are usually weight files, not executables. Licence effects depend on the actual terms, and adapters can be hashed and signed like any other artifact.",
   "subtopic": "3.7"
  },
  {
   "question": "Users can withdraw consent for their data to be used in model training. Which design choice makes it MOST practical to honour those requests?",
   "options": [
    "Asking users to confirm the withdrawal by email each time the model is retrained",
    "Tagging each record with its lawful basis and keeping the tag through lineage",
    "Keeping one combined training file with no user identifiers, so that all records are treated alike",
    "Publishing a privacy notice that explains how the training pipeline works"
   ],
   "correct": 1,
   "explanation": "If the lawful basis travels with each record, the pipeline can find and exclude the affected records in every derived dataset. Withdrawing consent must be as easy as giving it, so repeated confirmation is not acceptable. Removing the identifiers makes the records impossible to find. A notice informs people but does not act on their request.",
   "subtopic": "3.2"
  },
  {
   "question": "Several hospitals train a shared model with federated learning. Why is data poisoning harder to detect here than in centralized training?",
   "options": [
    "The coordinating server sees only model updates, not the data that produced them",
    "Federated learning encrypts the global model, so its accuracy cannot be measured",
    "Each hospital must use the same training data, so errors are repeated",
    "Local training removes the labels from the data before the model has a chance to learn from it"
   ],
   "correct": 0,
   "explanation": "Raw data stays with each participant, so the server cannot inspect the records behind an update. It has to validate the updates and test the combined model instead. The global model can still be evaluated. Participants use their own data, not the same data, and local training does not remove labels.",
   "subtopic": "3.3"
  },
  {
   "question": "A company ships its proprietary vision model inside a mobile app so that it works offline. Which statement about protecting the model is MOST accurate?",
   "options": [
    "API rate limiting is enough, because extraction always needs a large number of queries",
    "Signing the model file prevents anyone from copying the weights",
    "Watermarking the model stops attackers from reading it on the device",
    "The weights are on the attacker's device and need protection there"
   ],
   "correct": 3,
   "explanation": "On-device weights can be copied from storage or memory, so they should be encrypted there and decrypted only in trusted hardware. There is no API in the path to rate limit. A signature shows whether the file was changed, not whether it was copied. A watermark helps prove theft later but does not prevent it.",
   "subtopic": "3.6"
  },
  {
   "question": "A support assistant falls back to a smaller model when the main model is overloaded. What should be confirmed BEFORE relying on this fallback in production?",
   "options": [
    "That the smaller model gives answers of the same length and tone as the main one",
    "That it has the same guardrails, access controls and safety tests",
    "That users are blocked from the assistant whenever the fallback is active",
    "That the smaller model was trained by the same vendor as the main model"
   ],
   "correct": 1,
   "explanation": "An attacker can force a fallback by creating load, so a weaker fallback becomes a way around the controls. It needs the same protection and testing as the main model. Matching tone is a quality concern. Blocking users defeats the purpose of graceful degradation. The vendor's identity says nothing about whether the controls are in place.",
   "subtopic": "3.6"
  },
  {
   "question": "A vendor supplies a model with a valid signature and a complete AI bill of materials. In testing, one unusual phrase makes the model approve every request. What is the BEST conclusion?",
   "options": [
    "The signature must be forged, because signed models cannot contain hidden behaviour",
    "The AIBOM is incomplete, because it would normally list this behaviour",
    "The model may contain a backdoor and should be quarantined",
    "The result is normal non-determinism, so repeat the test at a lower temperature"
   ],
   "correct": 2,
   "explanation": "A signature proves origin and integrity, and an AIBOM lists components. Neither shows how the model behaves. A consistent response to a specific trigger points to a backdoor, so the model should not be used until this is explained. Non-determinism would vary from run to run, not follow one phrase.",
   "subtopic": "3.7"
  },
  {
   "question": "Before each training run, a pipeline downloads the latest version of a public dataset. Which change BEST reduces the supply chain risk?",
   "options": [
    "Pin a reviewed version by hash, and review each update before the pipeline uses it",
    "Download the dataset over TLS so that it cannot be changed in transit",
    "Run the download more often so that corrections arrive sooner",
    "Store the downloaded dataset in an encrypted bucket with restricted access"
   ],
   "correct": 0,
   "explanation": "Pinning by hash means the pipeline trains only on data that someone reviewed, and an upstream change cannot slip in unnoticed. TLS protects the transfer, not the content that was published. More frequent downloads bring in a poisoned version sooner. Encryption at rest protects a copy that may already be poisoned.",
   "subtopic": "3.7"
  }
 ],
 "exam": [
  {
   "question": "A multinational insurer plans to move its claims-triage model training from an EU region to a US region to cut GPU costs. The training data contains EU policyholders' personal data, and the plan also replicates the retrieval vector store to three continents for latency. The project is scheduled to start next week. What should the security architect do FIRST?",
   "options": [
    "Map the cross-border data flows and confirm a lawful transfer mechanism and residency obligations",
    "Encrypt the training data and vector store with customer-managed keys so the migration can proceed on schedule",
    "Pseudonymize policyholder identifiers so that the data is no longer considered personal data after transfer",
    "Ask the US cloud provider to sign a non-disclosure agreement covering the replicated vector store"
   ],
   "correct": 0,
   "explanation": "Transfers outside the EEA need a lawful Chapter V mechanism and must respect any residency or localization rules, so the data flows have to be mapped and validated first. Encryption is a good safeguard but does not by itself make a transfer lawful. Pseudonymized data is still personal data. An NDA is not a GDPR transfer mechanism.",
   "subtopic": "3.1"
  },
  {
   "question": "A company uses a SaaS LLM provider to fine-tune a model on the company's customer records, strictly following the company's documented instructions. Under the GDPR, which statement is MOST accurate?",
   "options": [
    "The provider becomes the controller because it physically performs the fine-tuning computation on its own infrastructure",
    "Both parties are processors because neither collected the data directly from the customers concerned",
    "Neither party has GDPR obligations because the output of fine-tuning is model weights, not personal data",
    "The company is the accountable controller; the provider acts as its processor"
   ],
   "correct": 3,
   "explanation": "The party that determines the purposes and means is the controller. A provider acting on documented instructions is a processor and needs an Art. 28 agreement. Performing the computation does not make the provider a controller. The company collected the data and decides its use, so it is not a processor. Processing personal data to produce weights is still processing.",
   "subtopic": "3.1"
  },
  {
   "question": "The owner of a customer dataset has mandated encryption at rest, quarterly access reviews and nightly backups for the data lake used in model training. Which role is responsible for implementing and operating these controls?",
   "options": [
    "Information owner",
    "Data steward",
    "Data subject",
    "Data custodian"
   ],
   "correct": 3,
   "explanation": "The custodian, typically IT or platform operations, implements and operates the technical safeguards that the owner defines. The owner is accountable and sets requirements. The steward manages quality and metadata. Data subjects are the people the data describes.",
   "subtopic": "3.1"
  },
  {
   "question": "A team generates embeddings from documents classified as Confidential and stores them in a new vector database. How should the vector database be classified?",
   "options": [
    "At least Confidential, because derived embeddings can reveal or reconstruct the source content",
    "Public, because embeddings are numeric vectors that humans cannot read directly",
    "Internal, because transformation lowers the sensitivity of the original documents by one level",
    "Unclassified until a penetration test proves the vectors can be inverted"
   ],
   "correct": 0,
   "explanation": "Derived data inherits the classification of its most sensitive source unless a documented assessment shows otherwise. Embedding inversion and retrieval leakage are known risks. Unreadable to humans does not mean safe, there is no automatic downgrade rule, and leaving data unclassified until a test runs reverses the precautionary approach.",
   "subtopic": "3.1"
  },
  {
   "question": "A data scientist finds a large text corpus on a shared drive that would greatly improve a fine-tuning project. No one knows where it came from, what licence applies, or whether it contains personal data. The project deadline is close, and the corpus passed a basic malware scan. What is the BEST course of action?",
   "options": [
    "Quarantine it, record the unknown provenance, and use it only after owner-approved risk assessment",
    "Use the corpus because the malware scan passed, and document its origin once the deadline has been met",
    "Use a random 10% sample of the corpus to limit the potential impact while still improving the model",
    "Delete the corpus immediately so that no other team can use it before it is reviewed"
   ],
   "correct": 0,
   "explanation": "Data of unknown provenance carries licensing, privacy and poisoning risk. NIST SP 800-218A asks producers to track provenance and document data whose provenance is unknown, and the owner must accept the risk before use. A malware scan does not detect poisoning or licence problems. Sampling still uses unvetted data. Deleting it may destroy evidence and loses a potentially legitimate asset without investigation.",
   "subtopic": "3.1"
  },
  {
   "question": "A poisoned upstream data source has been confirmed. Which capability MOST directly allows the organization to identify every model version that may be affected?",
   "options": [
    "Lineage records linking each model version to its exact dataset versions",
    "A data classification scheme applied consistently to every upstream data feed",
    "A data loss prevention policy that monitors the training cluster's network egress",
    "Model cards published for each production model, summarizing its training data"
   ],
   "correct": 0,
   "explanation": "Lineage traces data from source through transformations to the models trained on it, which enables impact analysis. Classification describes sensitivity, not flow. DLP prevents exfiltration. Model cards summarize training data at a high level and lack exact version linkage.",
   "subtopic": "3.1"
  },
  {
   "question": "An AI team keeps every raw training snapshot indefinitely \"for reproducibility\". Many snapshots contain personal data of former customers. Legal points out that the GDPR requires data to be kept no longer than necessary. The team says deleting snapshots would make it impossible to retrain old model versions. Which approach BEST resolves this?",
   "options": [
    "Keep all snapshots, because reproducibility is a legitimate interest that always overrides the storage limitation principle",
    "Set a justified, documented retention period, minimize or de-identify what is archived, and delete the rest",
    "Delete all snapshots immediately and accept that historical models can never be reproduced",
    "Move the snapshots to cheaper archive storage, which removes the retention obligation"
   ],
   "correct": 1,
   "explanation": "Storage limitation allows retention only as long as a documented purpose justifies it, and minimization or de-identification reduces what must be kept. Reproducibility does not automatically override the principle. Deleting everything at once may break legitimate obligations such as model audit evidence. Storage tier has no effect on legal obligations.",
   "subtopic": "3.1"
  },
  {
   "question": "A team uses an LLM to generate synthetic patient records that augment a diagnostic training set. Which provenance information is MOST important to record for the synthetic records?",
   "options": [
    "Only the date on which the records were generated and the name of the project that requested them",
    "That the records are synthetic, plus the generator version and its seed data",
    "The type and count of GPUs used for generation, so that the run can be reproduced exactly",
    "The names of the clinicians who will eventually use the trained diagnostic model"
   ],
   "correct": 1,
   "explanation": "Synthetic provenance must allow reviewers to separate synthetic from real data and to trace the generator and seed data. Those details matter for leakage checks and for model-collapse controls. The generation date alone is not enough, and GPU type and end users have no bearing on data trustworthiness.",
   "subtopic": "3.1"
  },
  {
   "question": "A government agency's data localization law requires citizen data to remain in-country. The agency wants to use a hosted LLM whose default endpoint processes prompts in another country. What is the BEST approach?",
   "options": [
    "Use the default endpoint but strip citizens' names from prompts before they are sent",
    "Use the default endpoint, because prompts are processed transiently and never stored abroad",
    "Encrypt prompts in transit with TLS so that the processing location becomes irrelevant",
    "Use an in-country deployment or regional endpoint, assured contractually"
   ],
   "correct": 3,
   "explanation": "Localization rules govern where data is processed and stored, so the processing location has to change and be contractually assured. Stripping names still leaves citizen data abroad. Transient processing abroad still counts as processing there. TLS protects data in transit but does not change where it is processed.",
   "subtopic": "3.1"
  },
  {
   "question": "When should a sensitive data impact assessment be carried out for a new AI use case that will process health data?",
   "options": [
    "After the model has been deployed and has produced results that can be assessed",
    "Only after a data breach involving the health data has occurred",
    "At design time, before processing starts, and again when processing changes",
    "At the end of each fiscal year, together with financial audits"
   ],
   "correct": 2,
   "explanation": "Impact assessments are preventive. They shape design decisions and must happen before processing starts, then be updated when the processing changes. Assessing after deployment or after a breach is too late, and an annual financial calendar is unrelated to when risks change.",
   "subtopic": "3.1"
  },
  {
   "question": "A cloud provider's region-locking feature guarantees that customer training data is stored only in Germany. Which requirement does this feature satisfy?",
   "options": [
    "Data sovereignty against all foreign legal demands",
    "Purpose limitation",
    "Chain of custody",
    "Data residency"
   ],
   "correct": 3,
   "explanation": "Region-locking controls the physical location of storage, which is residency. It does not by itself protect against foreign legal demands on a provider headquartered elsewhere, which is the sovereignty question. Purpose limitation and chain of custody are unrelated controls.",
   "subtopic": "3.1"
  },
  {
   "question": "A hospital wants an AI startup to build a sepsis-prediction model using inpatient records. The startup will host the data in its own cloud and needs vitals, labs and admission timestamps. The hospital's CIO wants to send a full database export this week to speed things up. What should the hospital's security officer require FIRST?",
   "options": [
    "A complete database export so that the startup's data scientists can decide which fields are useful",
    "A promise from the startup to delete the data once the model has been trained",
    "A signed business associate agreement, with sharing limited to the minimum necessary",
    "A penetration test of the startup's website before any data transfer"
   ],
   "correct": 2,
   "explanation": "Under HIPAA a vendor handling PHI on a covered entity's behalf is a business associate, so a BAA must be in place before disclosure, and the minimum necessary standard limits what is shared. A full export violates minimum necessary. A deletion promise is not a substitute for a BAA. A website penetration test does not address the legal prerequisite.",
   "subtopic": "3.2"
  },
  {
   "question": "A user who gave consent for their data to be used to improve a recommendation model withdraws that consent. Consent was the only lawful basis for the processing. What is the MOST appropriate response?",
   "options": [
    "Continue using the data, because it was collected while consent was valid and cannot be withdrawn retroactively",
    "Switch the lawful basis to legitimate interests so the training can continue",
    "Delete the user's account but keep their data in the current training pipeline",
    "Stop using their data for training and exclude it from future sets; assess erasure"
   ],
   "correct": 3,
   "explanation": "Withdrawal does not make past processing unlawful, but further processing based on that consent must stop, and erasure may follow. Data collected under valid consent cannot keep being used after withdrawal. Swapping the lawful basis after the fact is not permitted. Deleting the account while keeping the data in the pipeline defeats the withdrawal.",
   "subtopic": "3.2"
  },
  {
   "question": "A lender's model automatically rejects loan applications with no human involvement. An applicant objects. Under GDPR Art. 22, which safeguard is MOST relevant?",
   "options": [
    "The right to receive a copy of the model's source code",
    "The right to require the lender to retrain the model on the applicant's data",
    "The right to have the decision made by a different AI model",
    "The right to obtain human intervention, express a point of view and contest the decision"
   ],
   "correct": 3,
   "explanation": "Art. 22 limits solely automated decisions with legal or similarly significant effects and, where they are allowed, requires safeguards including human intervention and the ability to contest. Source code disclosure, retraining on demand and review by another model are not rights the regulation grants.",
   "subtopic": "3.2"
  },
  {
   "question": "Call-center agents need to confirm a customer's identity using only the last four digits of a card number, while the full number stays in the backend. Which technique BEST fits?",
   "options": [
    "Dynamic data masking applied at the presentation layer",
    "Differential privacy applied to the card number field",
    "One-way hashing of the card number in the backend database",
    "Static anonymization of the entire customer table"
   ],
   "correct": 0,
   "explanation": "Dynamic masking shows only permitted characters to specific roles and leaves the source intact. Differential privacy is for aggregate statistics, not individual record lookup. Hashing alone would stop legitimate backend processing that needs the PAN. Anonymizing the whole table would destroy the operational data.",
   "subtopic": "3.2"
  },
  {
   "question": "A research team removed names and addresses from a dataset but kept birth date, ZIP code and gender before publishing it for model training. Which risk remains MOST significant?",
   "options": [
    "Model extraction by anyone who downloads the published dataset and trains on it",
    "Backdoor insertion into every model that is later trained on the published dataset",
    "Re-identification by linking the quasi-identifiers with public data",
    "Compromise of the key used to encrypt the dataset before it was published"
   ],
   "correct": 2,
   "explanation": "Combinations of quasi-identifiers such as birth date, ZIP code and gender can single out many individuals when linked with public records, so the data is not truly anonymized. Model extraction targets a deployed model, not a dataset. Backdoors need malicious manipulation, and key compromise does not apply to a published, unencrypted dataset.",
   "subtopic": "3.2"
  },
  {
   "question": "A lender states that its credit model cannot discriminate because race and gender were removed from the training features. An external audit nevertheless finds significantly worse approval rates for one ethnic group. The data team notes that postcode and shopping categories are among the strongest features. Which action BEST addresses the root cause?",
   "options": [
    "Remove postcode from the feature set and redeploy the model without further outcome testing",
    "Test outcomes across protected groups, under safeguards, and mitigate proxy features",
    "Add a disclaimer to the application form stating that decisions are automated",
    "Increase the size of the training set using the same data sources"
   ],
   "correct": 1,
   "explanation": "Removing protected attributes does not remove bias, because proxies such as postcode can encode them. Measuring outcomes by group, which may require processing sensitive attributes under safeguards (as the EU AI Act Art. 10 allows for high-risk systems), is needed to find and fix the problem. Dropping one proxy without testing may leave others. A disclaimer does not fix discrimination, and more data from the same biased sources reproduces the bias.",
   "subtopic": "3.2"
  },
  {
   "question": "An analytics service answers differentially private queries about patient data. A single analyst submits thousands of slightly varied queries over a week. Why is this a concern?",
   "options": [
    "Each differentially private query is independent, so repeated queries carry no extra risk",
    "Differential privacy encrypts results, so the only risk is key theft",
    "Repeated queries reduce noise only for local differential privacy, not for the central model",
    "Privacy loss composes across queries, so the cumulative budget must be tracked and capped"
   ],
   "correct": 3,
   "explanation": "Under composition, privacy loss adds up across releases, so per-user budgets and query monitoring are needed. OWASP also notes that adaptive querying can erode DP protection. Queries are not risk-free in aggregate, DP is not encryption, and composition applies to the central model as well.",
   "subtopic": "3.2"
  },
  {
   "question": "A public chatbot exposed other customers' personal data in its responses for several hours. The company is a GDPR controller, and the breach is likely to pose a risk to individuals. What is the notification requirement to the supervisory authority?",
   "options": [
    "Notify within 30 days, after the root-cause analysis is complete",
    "No notification is needed because the exposure was caused by an AI system rather than a hacker",
    "Notify without undue delay and, where feasible, within 72 hours of becoming aware of the breach",
    "Notify only if more than 500 individuals were affected"
   ],
   "correct": 2,
   "explanation": "GDPR Art. 33 requires notification to the supervisory authority without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in risk. Waiting for full RCA is not allowed, though information may be supplied in phases. An AI cause does not exempt the breach. The 500-person threshold belongs to US HIPAA media-notice rules, not the GDPR.",
   "subtopic": "3.2"
  },
  {
   "question": "Customers sometimes paste full card numbers into a support chatbot. Transcripts are stored and used to improve the model. Which control BEST addresses PCI DSS obligations?",
   "options": [
    "Encrypt the stored transcripts with a dedicated key and continue using them for training",
    "Add a banner asking customers not to share card numbers, and log each time it is displayed",
    "Redact PANs at input before storage and purge existing PANs from transcripts and training sets",
    "Restrict transcript access to the ML team only, with quarterly access reviews"
   ],
   "correct": 2,
   "explanation": "Card data should not land in logs or training sets at all. Redacting at ingestion and purging what already exists removes it from scope. Encrypted PAN in transcripts and models is still stored cardholder data. A banner is an awareness measure with no enforcement. Restricting access does not remove the stored data or the training exposure.",
   "subtopic": "3.2"
  },
  {
   "question": "A payments firm's fraud model still scores 98% on its standard test set, but analysts notice it consistently misses fraud from one merchant category. An investigation shows that a contractor's account changed several thousand labels in that category over the past month. Leadership wants the model fixed by retraining tonight. What should the security lead do FIRST?",
   "options": [
    "Preserve logs and dataset snapshots, then use lineage to scope affected versions",
    "Retrain tonight on the current dataset with stronger regularization to reduce the effect of bad labels",
    "Disable the contractor's account and immediately delete every label that the account ever created",
    "Raise the model's decision threshold for the affected merchant category until the next release"
   ],
   "correct": 0,
   "explanation": "Preserving evidence and scoping the impact comes first, so the response is defensible and remediation targets the right versions. Retraining on the same poisoned data repeats the problem. Disabling the account is appropriate, but deleting labels destroys evidence and may remove legitimate work. Adjusting the threshold hides the symptom without fixing the poisoned data.",
   "subtopic": "3.3"
  },
  {
   "question": "In a federated learning deployment, one participant sends crafted model updates designed to implant attacker-chosen behaviour in the global model. Which mitigation is MOST appropriate?",
   "options": [
    "Encrypting each client's local training data at rest on its own devices",
    "Increasing the number of global training rounds to dilute any single client",
    "Robust aggregation and validation of client updates",
    "Publishing the global model's weights so that participants can inspect them"
   ],
   "correct": 2,
   "explanation": "This is model poisoning through updates, which robust aggregation (for example, clipping or outlier-resistant averaging) and update validation address. Encrypting local data does not stop a malicious participant. More rounds give the attacker more opportunities. Publishing weights does not detect malicious contributions and increases exposure.",
   "subtopic": "3.3"
  },
  {
   "question": "A code-assistant model sometimes outputs real API keys that appeared in public repositories used for training. Which preventive control would have been MOST effective?",
   "options": [
    "Rotating the inference service's TLS certificates and pinning them in the client",
    "Rate limiting requests to the code assistant per user and per organization",
    "Scrubbing secrets and deduplicating the corpus before training",
    "Watermarking the code assistant's outputs so that leaked keys can be traced"
   ],
   "correct": 2,
   "explanation": "Training data extraction exploits memorized content. Removing secrets and duplicate copies before training reduces both memorization and leakage. TLS rotation does not affect what the model learned. Rate limiting slows probing but does not remove memorized secrets, and watermarking marks output without preventing disclosure.",
   "subtopic": "3.3"
  },
  {
   "question": "NIST SP 800-218A recommends including adversarial samples in training and testing data. What is the PRIMARY purpose of this practice?",
   "options": [
    "Increasing the dataset's size so that training converges faster and costs less compute",
    "Improving robustness by exposing the model to representative attacks",
    "Making membership inference attacks against the model mathematically impossible",
    "Removing the need to track provenance for the adversarial portion of the data"
   ],
   "correct": 1,
   "explanation": "Task PW.3.3 calls for adversarial samples to improve attack prevention, which is adversarial training and testing. Its aim is robustness, not training speed. It does not eliminate privacy attacks such as membership inference or remove the need for provenance tracking.",
   "subtopic": "3.3"
  },
  {
   "question": "A team assumes that its 2-billion-document pre-training corpus is too large for a few hundred poisoned documents to matter. Which statement BEST reflects current guidance?",
   "options": [
    "Poisoning risk always decreases in proportion to dataset size, so very large pre-training corpora are effectively safe",
    "Backdoors can only be implanted during fine-tuning, never during pre-training",
    "Poisoning requires attacker access to the model weights",
    "OWASP cites research that a small, roughly fixed number of poisoned documents can implant a backdoor at any corpus size"
   ],
   "correct": 3,
   "explanation": "OWASP's Data and Model Poisoning entry notes that a small number of poisoned documents can be enough to implant a backdoor whatever the dataset size, so dilution is not a defence. Poisoning can occur during pre-training as well as fine-tuning, and data poisoning does not require access to the weights.",
   "subtopic": "3.3"
  },
  {
   "question": "A customer-service LLM is periodically retrained on user thumbs-up and thumbs-down feedback. A coordinated group starts rating toxic responses as helpful from hundreds of new accounts. The next retraining cycle is scheduled automatically for this weekend. Which control would BEST prevent this from degrading the model?",
   "options": [
    "Increase the retraining frequency so that genuine feedback outweighs the coordinated ratings more quickly",
    "Validate feedback with human review, rate-limit preference signals, and gate the automated retraining",
    "Encrypt the feedback database so that attackers cannot read the ratings",
    "Disable the thumbs-down button so that only positive feedback is collected"
   ],
   "correct": 1,
   "explanation": "Feedback loops are a poisoning path. Validation, rate-limiting of preference signals and human oversight of automated retraining are recommended controls. Retraining more often speeds up the poisoning. Encryption does not stop attackers who submit ratings legitimately. Removing negative feedback makes the signal easier to manipulate.",
   "subtopic": "3.3"
  },
  {
   "question": "Before a training run, a pipeline compares the hash of each dataset shard with a signed manifest produced when the dataset was approved. What threat does this MOST directly address?",
   "options": [
    "Tampering with approved dataset files between approval and training",
    "Clean-label poisoning that was present before the dataset was approved",
    "Membership inference against the trained model",
    "Bias in how the original data was collected"
   ],
   "correct": 0,
   "explanation": "Hash checks against a signed manifest detect any change made after approval. Poisoning that was already in the data at approval time produces matching hashes, so it needs content validation. Membership inference and collection bias are not integrity problems.",
   "subtopic": "3.3"
  },
  {
   "question": "A team wants to use a synthetic dataset produced by a generative model trained on real customer records. Which validation is MOST important before treating the synthetic data as trustworthy and privacy-safe?",
   "options": [
    "Confirm that the synthetic files use the same schema and file format as the real dataset",
    "Check statistical fidelity to real data and test for memorized real records",
    "Verify that the generator model is the newest version available from the vendor",
    "Ensure that the synthetic dataset contains more records than the real dataset it supplements"
   ],
   "correct": 1,
   "explanation": "Synthetic data must be checked for utility (fidelity to real distributions) and for privacy (no leakage of the seed records). NIST SP 800-226 notes that synthetic data generated without DP can leak information. File format, generator version and dataset size say nothing about trustworthiness or privacy.",
   "subtopic": "3.3"
  },
  {
   "question": "An attacker queries a medical model to learn that a large share of its training data came from a single hospital's patient population, without identifying any individual. Which attack is this?",
   "options": [
    "Membership inference",
    "Model inversion of a specific record",
    "Property inference",
    "Backdoor poisoning"
   ],
   "correct": 2,
   "explanation": "Property inference reveals aggregate properties of the training data, such as source or demographic mix. Membership inference asks whether a particular record was in the training set. Inversion reconstructs specific inputs or features. Backdoor poisoning implants a trigger during training.",
   "subtopic": "3.3"
  },
  {
   "question": "An HR assistant agent has a service account that can read the entire data warehouse. A manager asks it about their team's training completion, and the agent's answer includes salary data for other departments. The CISO wants a scalable fix as more agents are deployed. Which approach is BEST?",
   "options": [
    "Add a system prompt instructing the agent never to reveal salary information",
    "Rotate the agent's service account password monthly",
    "Route agent queries through a catalog that enforces declared purpose and the user's entitlements",
    "Train the agent on a summary of HR policies so it understands what is sensitive"
   ],
   "correct": 2,
   "explanation": "Purpose-based access through a governed data catalog, combined with on-behalf-of user authorization, limits what an agent can retrieve and scales across agents. Prompt instructions are not a security boundary. Password rotation does not reduce the account's excessive privileges. Training on policy does not enforce access control.",
   "subtopic": "3.4"
  },
  {
   "question": "A RAG system currently retrieves the top documents and then removes any that the user is not authorized to see from the generated answer. Why is this design weak?",
   "options": [
    "Retrieval becomes too slow when authorization filters are applied before the generation step",
    "Vector databases cannot store document access metadata alongside the embedding vectors",
    "Filtering after generation violates the GDPR's requirement for a lawful basis for processing",
    "The model has already seen the unauthorized content; enforce authorization in the retrieval query"
   ],
   "correct": 3,
   "explanation": "Filtering after generation cannot undo content already placed in the model's context. OWASP recommends enforcing document- and chunk-level permissions inside the retrieval query. Pre-retrieval filtering is a standard pattern that performs well. Vector stores support metadata filters. The weakness is a security design flaw, not a lawful-basis question.",
   "subtopic": "3.4"
  },
  {
   "question": "A security engineer discovers a long-lived cloud API key used by the model training pipeline committed in a public code repository. What should be done FIRST?",
   "options": [
    "Revoke or rotate the exposed key and review its recent usage for misuse",
    "Remove the commit from the repository history",
    "Move all pipeline secrets into a secrets manager",
    "Add a pre-commit hook that scans for secrets"
   ],
   "correct": 0,
   "explanation": "An exposed credential must be invalidated immediately, because it may already have been copied, and then its use investigated. Rewriting history does not invalidate copies others already made. A secrets manager and pre-commit scanning are the right longer-term fixes but do not contain the current exposure.",
   "subtopic": "3.4"
  },
  {
   "question": "A DSPM tool flags that a copy of production customer data, including personal data, exists in an unencrypted development bucket used for model experiments. What is the BEST next step?",
   "options": [
    "Restrict the bucket, notify the data owner, and assess authorization and exposure",
    "Delete the bucket and all its contents immediately, without further investigation, to remove the risk",
    "Enable default encryption on the bucket and close the finding as remediated",
    "Ignore the finding, because development environments are out of scope for DSPM tooling"
   ],
   "correct": 0,
   "explanation": "Contain first, then involve the accountable owner and assess whether the copy was permitted and whether a breach occurred. Deleting without investigation may destroy evidence of exposure. Enabling encryption alone leaves an unauthorized copy in place and does not assess exposure. Development copies of production data are exactly what DSPM is meant to find.",
   "subtopic": "3.4"
  },
  {
   "question": "In confidential computing for AI inference, what is the PRIMARY purpose of remote attestation?",
   "options": [
    "To verify that a genuine, correctly configured TEE is running before secrets are released",
    "To encrypt the model's outputs before they leave the data center",
    "To prove to users that the model's answers are factually correct",
    "To rotate the TEE's encryption keys on a fixed schedule"
   ],
   "correct": 0,
   "explanation": "Attestation gives cryptographic evidence of the enclave's identity and state, so that a key broker releases keys or data only to trusted environments. It does not encrypt outputs, verify factual accuracy or schedule key rotation.",
   "subtopic": "3.4"
  },
  {
   "question": "A team considers fully homomorphic encryption so a cloud model can run inference on encrypted medical images. What is the MAIN trade-off to evaluate?",
   "options": [
    "Homomorphic encryption exposes plaintext to the cloud host during computation",
    "Large computational and latency overhead compared with processing plaintext",
    "Homomorphic encryption cannot be used together with TLS",
    "Homomorphic encryption makes the data subject to PCI DSS"
   ],
   "correct": 1,
   "explanation": "FHE keeps data encrypted during computation but is far slower and more resource-intensive, which limits practical model sizes and latency. It does not expose plaintext to the host; that is its purpose. It is compatible with TLS, and it has no bearing on PCI DSS applicability.",
   "subtopic": "3.4"
  },
  {
   "question": "A company is ending its contract with a cloud AI platform that hosted its fine-tuning datasets, checkpoints and vector indexes on shared, multi-tenant storage. The company has no physical access to the provider's drives, which will keep serving other tenants. The provider encrypts each tenant's data under tenant-specific keys in its KMS. Which exit requirement BEST gives assurance that the company's data is unrecoverable?",
   "options": [
    "Physical micro-shredding of every drive that ever held the company's data, witnessed by company staff",
    "A provider attestation that the company's files were deleted through the storage service's standard API",
    "Cryptographic erase of the tenant-specific keys and their backups, confirmed by a certificate of key destruction",
    "A multi-pass overwrite of the company's storage volumes, performed by the provider's operations team"
   ],
   "correct": 2,
   "explanation": "On shared cloud media the practical purge is cryptographic erase: destroying every copy of the tenant's keys makes the remaining ciphertext unrecoverable, and NIST SP 800-88 Rev. 2 recognizes CE when its preconditions are met. Shredding shared drives that serve other tenants is not feasible. API deletion leaves recoverable data. Overwriting logical volumes on virtualized flash storage does not reliably reach every physical copy.",
   "subtopic": "3.4"
  },
  {
   "question": "An internal LLM assistant occasionally includes customer account details from its retrieval context in answers to employees who should not see them. Access controls are being redesigned, but that will take months. Which interim control is MOST effective?",
   "options": [
    "Input-side filtering that blocks the word \"customer\" in employee prompts",
    "Increasing the model's temperature so that its outputs are less precise",
    "Shortening the model's context window so that fewer documents fit in it",
    "Output-side semantic DLP that redacts customer data in completions"
   ],
   "correct": 3,
   "explanation": "Output filtering catches sensitive data on the way out, whatever prompt triggered it, which makes it a reasonable compensating control while authorization is fixed. Blocking a keyword in prompts is easy to evade and disrupts legitimate use. Temperature and context window changes are not data protection controls.",
   "subtopic": "3.4"
  },
  {
   "question": "Microservices in an AI platform (gateway, orchestrator, vector database and model server) communicate over an internal network. Which control BEST protects data in transit between them under a zero trust approach?",
   "options": [
    "Mutual TLS with workload identities on every service-to-service connection",
    "Relying on the internal network being isolated from the internet by firewalls and private subnets",
    "Encrypting the vector database's storage volumes",
    "Using an IP allowlist on the model server only"
   ],
   "correct": 0,
   "explanation": "mTLS encrypts traffic and authenticates both ends, without assuming the internal network is trusted. Network isolation is a perimeter assumption that zero trust rejects. Storage encryption protects data at rest. An IP allowlist on one service does not encrypt traffic or authenticate the workloads.",
   "subtopic": "3.4"
  },
  {
   "question": "A security policy requires key rotation for the KMS keys protecting training datasets. What is the PRIMARY security benefit of rotation?",
   "options": [
    "It removes the need to control access to the KMS, since old keys expire",
    "It allows data encrypted under retired keys to be read without calling the KMS",
    "It limits the data and time window exposed if a key is compromised",
    "It satisfies the GDPR requirement to delete training data after 72 hours"
   ],
   "correct": 2,
   "explanation": "Rotation bounds the cryptoperiod, reducing how much data any single key protects and how long a compromised key stays useful. It does not replace KMS access control, does not enable decryption outside the KMS, and has nothing to do with GDPR's 72-hour breach-notification window.",
   "subtopic": "3.4"
  },
  {
   "question": "A retailer's HR department wants to deploy a vendor model that ranks job applicants for interviews. The AI governance board uses a tiered model risk classification. The business sponsor asks to use the standard low-risk approval path because the model only makes recommendations. Which response is MOST appropriate?",
   "options": [
    "Approve the low-risk path because a human makes the final hiring decision",
    "Defer classification until the model has been in production for six months",
    "Let the vendor's own risk rating determine the internal classification",
    "Classify it as high risk, since hiring decisions significantly affect people, and use the enhanced workflow"
   ],
   "correct": 3,
   "explanation": "Recruitment and candidate-ranking systems significantly affect people and are listed as high-risk uses under the EU AI Act (Annex III), so they warrant stricter review, including bias evaluation. Human involvement does not automatically lower the tier. Classification must happen before deployment. The vendor's rating is an input, not a substitute for the organization's own assessment.",
   "subtopic": "3.5"
  },
  {
   "question": "A data scientist trained a model and is also listed as the sole approver for promoting it to production. Which governance principle does this violate?",
   "options": [
    "Data minimization",
    "Separation of duties",
    "Defense in depth",
    "Purpose limitation"
   ],
   "correct": 1,
   "explanation": "One person both building and approving a model removes independent review, which is a separation-of-duties failure. Data minimization and purpose limitation are privacy principles. Defense in depth concerns layered controls, not role conflicts.",
   "subtopic": "3.5"
  },
  {
   "question": "Hours after a new model version is released, monitoring shows a sharp rise in harmful outputs. What is the BEST immediate action?",
   "options": [
    "Retrain the new version with additional safety data before taking any other action",
    "Add a warning banner to the user interface explaining that outputs may be harmful",
    "Increase the logging level and continue to observe the model for another day",
    "Roll back to the last known-good signed model version"
   ],
   "correct": 3,
   "explanation": "A tested rollback to a verified prior version stops the harm quickly and preserves the faulty version for analysis. Retraining takes too long while harm continues. A banner and extra logging do not stop the harmful behaviour.",
   "subtopic": "3.5"
  },
  {
   "question": "Six months after deployment, a loan model's approval-rate gap between two demographic groups has grown steadily, although overall accuracy is unchanged. Which monitoring capability detected this?",
   "options": [
    "Data drift detection on the distributions of the model's input features",
    "Infrastructure latency monitoring on the model-serving cluster",
    "Bias drift tracking of fairness metrics by subgroup",
    "Model signature verification performed at every model load"
   ],
   "correct": 2,
   "explanation": "Bias tracking monitors fairness metrics over time and can catch disparity growth even when aggregate accuracy is stable. Input drift monitoring may not show a fairness change. Latency monitoring and signature checks address availability and integrity, not fairness.",
   "subtopic": "3.5"
  },
  {
   "question": "Monitoring of an inference API shows one account sending tens of thousands of near-identical queries with tiny input variations, all near decision boundaries. What should this anomaly MOST likely be investigated as?",
   "options": [
    "Possible model extraction or membership inference probing",
    "A normal increase in organic demand from a large enterprise customer",
    "A data drift event caused by changes in the upstream training pipeline",
    "A failed model signature check that is forcing clients to retry requests"
   ],
   "correct": 0,
   "explanation": "Systematic boundary-probing queries from one identity are a classic sign of extraction or privacy probing, and anomaly detection should alert on them. Organic demand rarely looks like this. Data drift concerns changes in input distributions across the user base, and signature failures happen at deployment rather than in query patterns.",
   "subtopic": "3.5"
  },
  {
   "question": "A health-tech company logs every prompt and completion from its clinical chatbot. Compliance wants complete transcripts retained for seven years to support investigations, but transcripts frequently contain patient names and diagnoses. The logs are currently readable by the whole engineering team. What is the BEST approach?",
   "options": [
    "Log with PHI tokenized or redacted, control re-identification keys separately, restrict access and set retention",
    "Keep the full transcripts for seven years but encrypt the log storage with a customer-managed key",
    "Stop logging prompts and completions to eliminate the privacy risk",
    "Keep full transcripts and rely on the engineers' confidentiality agreements"
   ],
   "correct": 0,
   "explanation": "Privacy-preserving audit trails keep accountability while minimizing sensitive content, controlling re-identification and limiting access and retention. Encryption alone still leaves full PHI readable to everyone who can decrypt the logs. Stopping logging removes investigative evidence. Confidentiality agreements do not enforce least privilege.",
   "subtopic": "3.5"
  },
  {
   "question": "Which rollout approach BEST limits the impact of a faulty model update while still validating it on real traffic?",
   "options": [
    "A simultaneous cutover of all traffic to the new version",
    "A canary release to a small share of traffic, with automatic rollback",
    "Deploying the update only to the development environment indefinitely",
    "Asking users to opt in to the new version through a settings page"
   ],
   "correct": 1,
   "explanation": "Canary releases expose a small population first and roll back automatically when metrics degrade. A full cutover maximizes the blast radius. Development-only deployment never validates on real traffic. Opt-in is not a controlled, representative, monitored rollout.",
   "subtopic": "3.5"
  },
  {
   "question": "A new model fails the organization's bias validation gate by a small margin. The business owner wants to deploy it anyway to meet a product launch date, and an engineer offers to disable the gate for this release. The previous model version is still in production and performing adequately. What is the MOST appropriate action?",
   "options": [
    "Keep the gate enforced; deploy only after remediation or formal risk acceptance by the owner",
    "Let the engineer disable the gate for this release only and re-enable it immediately after the launch",
    "Deploy the model because the margin is small and the launch date is fixed",
    "Retire the current production model so the team focuses on fixing the new one"
   ],
   "correct": 0,
   "explanation": "Validation gates enforce policy, so exceptions must go through formal risk acceptance by the accountable owner, or the model must be fixed first. Disabling the gate informally bypasses governance. A small margin does not justify unapproved deployment. Retiring a working model adds risk without solving anything.",
   "subtopic": "3.5"
  },
  {
   "question": "An LLM's responses are inserted directly into a web page as HTML. A tester gets the model to output a script tag that executes in other users' browsers. Which control MOST directly addresses this?",
   "options": [
    "Add an instruction to the system prompt telling the model never to produce HTML or script tags",
    "Rate limit the tester's account and block similar prompts at the API gateway",
    "Treat model output as untrusted and encode or sanitize it for the HTML context",
    "Sign the model weights and verify the signature each time the model is loaded"
   ],
   "correct": 2,
   "explanation": "This is improper output handling. Encoding or sanitizing output for its destination (HTML, SQL, shell) stops injection into downstream systems. Prompt instructions can be bypassed. Rate limiting and signing do not prevent malicious content from being rendered.",
   "subtopic": "3.5"
  },
  {
   "question": "A downstream team deploying a vendor model wants to know whether it is suitable for use with children. Which artifact should they consult FIRST?",
   "options": [
    "The model card's intended use, out-of-scope use and evaluation sections",
    "The model's hash and signature record in the approved model registry",
    "The vendor's invoice, order form and licence key documentation",
    "The inference server's container image manifest and dependency list"
   ],
   "correct": 0,
   "explanation": "Model cards document intended and out-of-scope uses, evaluation populations and limitations, which is the first source for a suitability decision. A registry hash confirms integrity, not suitability. Invoices and container manifests do not describe the model's appropriate uses.",
   "subtopic": "3.5"
  },
  {
   "question": "Shortly after a company exposes its proprietary document-classification model via a public API, a competitor launches a product with nearly identical behaviour, including the company's rare edge-case errors. The company embedded a secret trigger-response watermark during training and kept records of probe inputs. Legal asks for the BEST evidence that the competitor's model was derived from theirs. What should the security team do?",
   "options": [
    "Request the competitor's training data and model weights under a public records or freedom of information law",
    "Compare the two products' marketing materials for similar wording",
    "Probe the competitor's product with the secret watermark triggers and fingerprint inputs, documenting matches",
    "Rotate the API keys of all customers to stop further extraction"
   ],
   "correct": 2,
   "explanation": "Watermark trigger responses and behavioural fingerprints (including shared idiosyncratic errors) are designed to give evidence of derivation. Records requests do not generally apply to private companies. Marketing similarity is weak evidence. Rotating keys may help prevention but provides no evidence of the past theft.",
   "subtopic": "3.6"
  },
  {
   "question": "A text-generation API returns token log-probabilities for every response by default. Most customers never use them. What is the BEST change from a model confidentiality perspective?",
   "options": [
    "Increase the default maximum output length so that fewer requests are needed per task",
    "Disable log-probability output by default; enable it only for vetted uses",
    "Publish the model's architecture so that attackers gain little from probing the API",
    "Add a CAPTCHA to the developer documentation website and the sign-up page"
   ],
   "correct": 1,
   "explanation": "Logits and log-probabilities significantly speed up extraction and distillation, so limiting their exposure follows least functionality. Longer outputs give attackers more signal, not less. Publishing the architecture helps attackers. A CAPTCHA on documentation does not protect the API.",
   "subtopic": "3.6"
  },
  {
   "question": "A frontier model developer wants to ensure that no single insider can export production model weights. Which control BEST achieves this?",
   "options": [
    "Multi-party authorization for any weight export, with indirect-only access",
    "Watermarking the weights so that any stolen copy can later be identified and attributed",
    "Encrypting the weights with a key held exclusively by the designated export administrator",
    "Publishing a model card that prohibits weight export and requires staff acknowledgment"
   ],
   "correct": 0,
   "explanation": "Requiring several approvers prevents a single insider from acting alone, and NIST SP 800-218A lists multi-party authorization among the measures for protecting weights. Watermarking only detects theft after it happens. A key held by one administrator recreates the single point of control. A policy statement in a model card does not enforce anything.",
   "subtopic": "3.6"
  },
  {
   "question": "Edge devices verify a vendor signature before loading any model update. An attacker who cannot forge signatures replays an older, validly signed model version that has a known safety flaw. Which control BEST prevents this?",
   "options": [
    "Verifying the signature twice, once at download and again at load time on the device",
    "Encrypting the model file on the device with a key derived from the hardware identity",
    "Watermarking each model version so that the vendor can later identify which one was used",
    "Anti-rollback checks that reject any signed model older than a minimum approved version"
   ],
   "correct": 3,
   "explanation": "A replayed old version carries a valid signature, so integrity checks pass. Version control must be enforced through signed version metadata and a minimum-version (anti-rollback) policy. Verifying the same valid signature twice still accepts it. Device encryption protects confidentiality, not version freshness. Watermarking is detective and does not block loading.",
   "subtopic": "3.6"
  },
  {
   "question": "An auditor asks which exact model version produced a disputed credit decision eight months ago. Which practice makes this question answerable?",
   "options": [
    "Keeping only the latest model version in the registry to avoid confusion over versions",
    "Retraining the model every month so that every decision reflects current data",
    "Storing each model's model card on the internal wiki with a change history",
    "Immutable versioning, with the version and hash logged for each inference"
   ],
   "correct": 3,
   "explanation": "Model integrity includes version control, and logging the version or hash with each decision links outcomes to specific artifacts. Keeping only the latest version loses history. Retraining frequency and wiki documentation do not trace individual decisions.",
   "subtopic": "3.6"
  },
  {
   "question": "Attackers use stolen API keys to run huge volumes of long prompts against a company's hosted LLM, producing a large unexpected bill. Which control MOST directly limits the financial impact?",
   "options": [
    "A model card stating the acceptable-use policy for API customers",
    "Per-key token quotas and hard spending caps",
    "Encrypting the stored prompts at rest with a customer-managed key",
    "Watermarking the generated text so that misuse can be attributed"
   ],
   "correct": 1,
   "explanation": "Denial-of-wallet attacks are contained by token-aware quotas and non-overridable cost caps. The OWASP Unbounded Consumption entry recommends both. A model card does not enforce limits. Encryption and watermarking do not restrict consumption.",
   "subtopic": "3.6"
  },
  {
   "question": "A vision-language service begins timing out for all users. Investigation shows a small number of requests containing crafted inputs that make each inference run many times longer than normal. Capacity cannot be expanded quickly, and the service supports emergency room triage staff. Which response BEST maintains availability?",
   "options": [
    "Shut the service down until the model can be retrained to resist the crafted inputs",
    "Bound per-request input size and compute time, filter abusive requests, and degrade gracefully for critical users",
    "Remove all rate limits so that legitimate requests can complete",
    "Increase the timeout for every request so that the long-running inferences can finish"
   ],
   "correct": 1,
   "explanation": "Resource-exhaustion (sponge) inputs are contained by bounding per-request cost and degrading gracefully for critical users. Shutting the service down causes the outage the attacker wanted. Removing rate limits and lengthening timeouts let the abusive requests consume even more capacity.",
   "subtopic": "3.6"
  },
  {
   "question": "A developer stored database credentials and internal pricing rules in an LLM application's system prompt. A red team extracted them with a few crafted prompts. Which remediation is BEST?",
   "options": [
    "Add an instruction to the system prompt telling the model never to reveal its instructions or configuration",
    "Remove secrets from the prompt; enforce credentials and logic in code and a vault",
    "Encrypt the system prompt before sending it to the model",
    "Shorten the system prompt so that it is harder to extract"
   ],
   "correct": 1,
   "explanation": "Hidden context, which OWASP covers as System Prompt Leakage and in its 2026 edition as Hidden Context Exposure, should be assumed discoverable, so secrets and authorization logic belong outside the model. Instructions not to reveal can be bypassed. The model needs plaintext to use the prompt, so encrypting it is not workable. A shorter prompt can still be extracted.",
   "subtopic": "3.6"
  },
  {
   "question": "A hospital is evaluating a vendor's fine-tuned clinical summarization model. The vendor declines to disclose its training data sources, citing trade secrets, and offers only a marketing white paper and high benchmark scores. The model would process PHI and influence clinical documentation. What is the BEST procurement decision?",
   "options": [
    "Adopt the model because its benchmark scores clearly exceed every alternative the hospital evaluated",
    "Require provenance disclosure or an AIBOM, audit rights and independent evaluation before adoption",
    "Adopt the model but add a disclaimer to clinical notes that AI was used",
    "Ask the vendor to sign an NDA and then adopt the model without further review"
   ],
   "correct": 1,
   "explanation": "Vendor provenance and authenticity must be verifiable before a high-impact deployment. Structured disclosure under confidentiality, audit rights and independent testing are the right conditions. Benchmarks do not reveal training data risks or backdoors. A disclaimer does not mitigate risk. An NDA protects the vendor's secrets but gives the hospital no assurance.",
   "subtopic": "3.7"
  },
  {
   "question": "A developer finds a popular model on a public hub published under an organization name that differs by one character from a well-known AI lab. Which control would MOST reliably have prevented its use?",
   "options": [
    "Choose whichever model has the highest download count and the most community likes",
    "Allow only verified publishers, pinned by digest, through an internal approved registry",
    "Scan the model card for spelling errors and inconsistencies before downloading",
    "Require that every downloaded model file is smaller than 10 GB before it is loaded"
   ],
   "correct": 1,
   "explanation": "Lookalike publisher accounts are a known supply chain attack. Verified-publisher allowlists, digest pinning and an internal registry stop them. Download counts can be inflated, a model card can be copied, and file size has no bearing on authenticity.",
   "subtopic": "3.7"
  },
  {
   "question": "A startup wants to fine-tune a commercial product on a popular public dataset. Which risk should the supply chain assessment examine that is MOST often overlooked by engineering teams?",
   "options": [
    "Whether the dataset's documentation and data card are written in the team's own language",
    "Whether the dataset's total size will fit within the training cluster's storage quota",
    "Licence terms restricting commercial use or imposing obligations on derived models",
    "Whether the dataset uses a file format that the team's existing loaders already support"
   ],
   "correct": 2,
   "explanation": "Public datasets often carry non-commercial or share-alike licences that create legal exposure for derived models, and engineering teams frequently skip this check. Documentation language, storage fit and loader compatibility are engineering conveniences, not the legal supply chain risk that is most often overlooked.",
   "subtopic": "3.7"
  },
  {
   "question": "An organization plans to build an internal assistant on an open-weight foundation model. Which statement BEST describes the residual risks it inherits?",
   "options": [
    "Open-weight models cannot contain backdoors, because anyone can inspect the published weights",
    "Unknown training data may embed bias, memorized personal data or undetected backdoors",
    "Fine-tuning on internal data removes every behaviour the model learned during pre-training",
    "Risks are transferred entirely to the model's original publisher"
   ],
   "correct": 1,
   "explanation": "Foundation models carry the risks of their opaque training data and process, so the organization should evaluate and red-team them for its own use case. Public weights do not reveal backdoors through inspection. Fine-tuning does not reliably remove pre-trained behaviour. Accountability for the deployment stays with the deployer.",
   "subtopic": "3.7"
  },
  {
   "question": "A company's product depends on a hosted third-party LLM. The provider sometimes updates the model behind the same endpoint name without notice, and these updates have changed outputs. What is the BEST risk treatment?",
   "options": [
    "Accept the changes, because hosted models are generally improved by each update the provider makes",
    "Switch to calling the endpoint less frequently so that fewer requests are affected by a change",
    "Cache all model outputs permanently and stop calling the API once enough answers are stored",
    "Pin model versions, require change notification contractually, and regression-test new versions"
   ],
   "correct": 3,
   "explanation": "Silent upstream changes are a supply chain risk. Version pinning, contractual change control and regression gates manage them. Updates can degrade safety or accuracy. Calling the endpoint less often does not prevent the change, and permanent caching breaks the product for new inputs.",
   "subtopic": "3.7"
  }
 ],
 "scenarios": [
  {
   "scenario": "Researchers find they can tell whether a particular patient's record was used to train a hospital's diagnostic model. They compare the model's confidence on that record with its confidence on similar records that were never in the training set.",
   "question": "Which attack are the researchers demonstrating?",
   "options": [
    "Membership inference",
    "Model inversion",
    "Property inference",
    "Model extraction through repeated confidence-score queries"
   ],
   "correct": 0,
   "explanation": "Membership inference decides whether a specific record was in the training set, often by exploiting higher confidence on training members. In a health context, membership alone reveals sensitive information. Model inversion reconstructs features of inputs, property inference learns aggregate dataset properties, and extraction copies the model's functionality.",
   "domains": [
    "domain3"
   ]
  },
  {
   "scenario": "A product analytics team wants to publish usage statistics derived from customer behaviour data. The privacy office demands a guarantee that can be stated mathematically and tuned, so that no individual's participation can be meaningfully detected from the published results.",
   "question": "Which approach BEST satisfies the privacy office?",
   "options": [
    "Differential privacy with a documented privacy budget (ε) set and tracked across releases",
    "Removing names, email addresses and other direct identifiers from the data before computing any of the aggregates",
    "Encrypting the analytics database with customer-managed keys",
    "Restricting the statistics to employees with a need to know"
   ],
   "correct": 0,
   "explanation": "Differential privacy is the technique that offers a formal, tunable guarantee, and NIST SP 800-226 explains how to evaluate it, including tracking ε across multiple releases. Removing direct identifiers leaves re-identification through quasi-identifiers possible. Encryption and access restriction protect who can see data, not what the published results reveal.",
   "domains": [
    "domain3"
   ]
  },
  {
   "scenario": "A company's ML pipeline signs model artifacts on the build server and verifies the signature there. The signed model is then copied to an object store and pulled by inference servers in three regions. A security review flags that nobody checks the artifact after it leaves the build server.",
   "question": "Which additional control BEST closes this gap?",
   "options": [
    "Re-sign the artifact monthly on the build server with a newly issued key and publish the new signature to the registry",
    "Encrypt the object store bucket with a new key",
    "Add the artifact's hash to the model card",
    "Verify the signature and hash against the exact artifact bytes on each inference server at load time, and refuse to serve on failure"
   ],
   "correct": 3,
   "explanation": "Verifying at the point of use catches tampering in storage, transit or on the host after the build. NIST SP 800-218A supports generating hashes and signatures for models (task PS.2.1). Re-signing on the build server repeats the existing check. Bucket encryption protects confidentiality but does not detect modification by someone with write access. A hash in a model card is useful only if someone actually checks it at load time.",
   "domains": [
    "domain3",
    "domain4"
   ]
  },
  {
   "scenario": "A security team confirms that an attacker can work out whether specific individuals' records were in a model's training set by analyzing its confidence scores. The model must stay in service, and the team is planning the next training cycle.",
   "question": "Which mitigation MOST directly reduces this risk in the retrained model?",
   "options": [
    "Rate limit the API per client and keep the current training approach, since slowing attackers addresses the root cause",
    "Train with differential privacy (for example DP-SGD) and reduce overfitting",
    "Clean the training data of outliers",
    "Add prompt-injection filters to user input"
   ],
   "correct": 1,
   "explanation": "Membership inference exploits memorization. DP-SGD bounds each record's influence, and reducing overfitting narrows the gap between members and non-members. Rate limiting and returning less detailed confidence scores help in the short term but do not fix what the model memorized. Outlier cleaning addresses poisoning, and prompt-injection filters address a different attack.",
   "domains": [
    "domain3"
   ]
  },
  {
   "scenario": "A customer has made a valid GDPR erasure request. Their records were part of the dataset used to train a production recommendation model, and the model can reproduce fragments of their purchase history.",
   "question": "What should the organization do to BEST meet its obligation?",
   "options": [
    "Delete only the source records and their backups, because trained models are exempt from the right to erasure",
    "Add more training data to dilute the customer's influence",
    "Delete the source records and remove their influence from the model by retraining or machine unlearning, using output suppression only as an interim measure",
    "Refuse the request because retraining is expensive"
   ],
   "correct": 2,
   "explanation": "Erasure must reach every copy of the data, and when a model can reproduce personal data the model itself must be dealt with. Retraining without the data, or unlearning approaches such as SISA, remove that influence, and output filters can serve as a stopgap. Models are not categorically exempt. Dilution does not remove memorized data. Cost alone is not grounds to refuse.",
   "domains": [
    "domain3"
   ]
  }
 ],
 "flashcards": [
  {
   "front": "Information owner vs. steward vs. custodian?",
   "back": "Owner: accountable, sets classification and approves uses (including training). Steward: day-to-day quality, metadata and lineage. Custodian: operates technical controls (storage, encryption, backup)."
  },
  {
   "front": "GDPR controller vs. processor?",
   "back": "The controller decides the purposes and means of processing and is accountable. The processor acts on the controller's documented instructions under an Art. 28 agreement, for example a SaaS provider fine-tuning for a customer."
  },
  {
   "front": "Data residency vs. sovereignty vs. localization?",
   "back": "Residency: where data is physically stored or processed. Sovereignty: whose laws apply to and can reach the data. Localization: a legal mandate to keep data in-country."
  },
  {
   "front": "Provenance vs. lineage?",
   "back": "Provenance: origin, licence, collection method and consent. Lineage: every transformation and downstream use, linking dataset versions to model versions."
  },
  {
   "front": "What is chain of custody for AI data?",
   "back": "A tamper-evident record of who held or changed a dataset or model artifact, and when and how, supported by hashes, signed manifests and append-only logs. It supports integrity and evidence."
  },
  {
   "front": "Stages of the AI data lifecycle (exam outline)?",
   "back": "Collection, validation, transformation, retention, archiving, deletion. Deletion must reach embeddings, caches, backups and derived models."
  },
  {
   "front": "When is a GDPR DPIA required?",
   "back": "Before processing likely to result in high risk to individuals (Art. 35), such as large-scale profiling or special-category data. Do it at design time."
  },
  {
   "front": "Pseudonymization vs. anonymization?",
   "back": "Pseudonymized data can be re-identified with separately held information and is still personal data. Truly anonymized data cannot reasonably be re-identified and falls outside the GDPR (Recital 26)."
  },
  {
   "front": "Differential privacy: what does ε mean?",
   "back": "The privacy-loss parameter. Smaller ε means stronger privacy and more noise. Privacy loss composes (adds up) across queries or releases, so budgets must be tracked (NIST SP 800-226)."
  },
  {
   "front": "Local vs. central differential privacy?",
   "back": "Local: each device adds noise before sending, so no trusted curator is needed. Central: a trusted curator holds raw data and adds noise to outputs or training, which gives better accuracy for the same ε."
  },
  {
   "front": "Tokenization vs. masking?",
   "back": "Tokenization: replaces a value with a surrogate and stores the mapping in a vault; reduces PCI DSS scope. Masking: hides part or all of a value from viewers (static or dynamic)."
  },
  {
   "front": "HIPAA de-identification methods?",
   "back": "Safe Harbor (remove 18 identifier types) or Expert Determination. A BAA is needed before a vendor receives PHI. The minimum necessary standard applies."
  },
  {
   "front": "Why doesn't deleting source rows satisfy the right to erasure for AI?",
   "back": "Models can memorize and reproduce training data. Options are retraining without the data, machine unlearning (for example SISA sharding), and output suppression as a stopgap."
  },
  {
   "front": "Four poisoning categories in NIST AI 100-2 E2025?",
   "back": "Availability (broad degradation), targeted (specific inputs), backdoor (hidden trigger), model poisoning (direct tampering with parameters or updates, for example in federated learning)."
  },
  {
   "front": "What is clean-label poisoning?",
   "back": "Poisoned samples carry correct labels, with the manipulation hidden in the features, so label audits do not catch it."
  },
  {
   "front": "SP 800-218A practice PW.3?",
   "back": "Confirm the integrity of training, testing, fine-tuning and aligning data before use. PW.3.1: analyze for poisoning, bias, homogeneity and tampering. PW.3.2: track provenance. PW.3.3: include adversarial samples."
  },
  {
   "front": "What is model collapse?",
   "back": "Degradation from recursively training on model-generated data: rare patterns disappear and errors compound. Controls: label synthetic data, cap its share, keep a verified human-data anchor set."
  },
  {
   "front": "DSPM vs. DLP?",
   "back": "DSPM discovers and classifies data at rest across clouds and assesses exposure. DLP inspects and blocks data in motion and in use. For LLMs, DLP needs semantic filtering on prompts, context and outputs."
  },
  {
   "front": "Encryption for the three data states?",
   "back": "At rest: AES with KMS-managed keys. In transit: TLS or mTLS. In use: confidential computing (attested TEEs, confidential GPUs), homomorphic encryption or secure multi-party computation."
  },
  {
   "front": "BYOK vs. HYOK?",
   "back": "BYOK: the customer generates key material and imports it into the provider's KMS. HYOK or external key management: the key never leaves the customer's control or HSM, so the provider cannot access it."
  },
  {
   "front": "Cryptographic erase vs. micro-shredding?",
   "back": "Cryptographic erase (a purge method in NIST SP 800-88 Rev. 2) destroys the encryption keys and needs a working, fully encrypted drive. Micro-shredding physically destroys media and is used for failed drives or the highest assurance."
  },
  {
   "front": "What belongs in a model card?",
   "back": "Intended and out-of-scope uses, training data summary, evaluation results across groups, limitations and ethical considerations. It is documentation, not proof of origin."
  },
  {
   "front": "Privacy-preserving audit trail?",
   "back": "Logs who, what, when and purpose for AI data events, with tokenized, hashed or redacted personal content, tamper-evident storage, restricted access and defined retention."
  },
  {
   "front": "Watermarking vs. fingerprinting?",
   "back": "Watermarking actively embeds a secret signal in the model or its outputs. Fingerprinting passively identifies a model from intrinsic behaviour. Both are detective and evidentiary, not preventive."
  },
  {
   "front": "Best controls against model extraction?",
   "back": "Authentication, per-identity quotas and rate limits, query-pattern anomaly detection, and limiting output detail (no logits or log-probabilities unless needed). Watermarking helps prove theft afterwards."
  },
  {
   "front": "SP 800-218A guidance on model weights?",
   "back": "PS.1.3: protect weights and configuration from unauthorized access and modification, keep them separate from training data, and apply risk-proportionate measures (encryption, hashes, signatures, multi-party authorization, air gaps). PS.1.1: indirect-only access."
  },
  {
   "front": "What does a valid model signature prove?",
   "back": "Origin (who signed it) and integrity (unchanged since signing). It does NOT prove the model is safe, unbiased or free of backdoors. Verify it at load time."
  },
  {
   "front": "Key foundation and pre-trained model supply chain risks?",
   "back": "Unknown training data (poisoning, PII, copyright, bias), unsafe pickle serialization, malicious LoRA adapters, lookalike publishers, silent upstream updates, and vendor terms allowing training on your prompts."
  }
 ],
 "glossary": [
  {
   "term": "Data Steward",
   "definition": "Role responsible for day-to-day data governance (quality rules, metadata, definitions and lineage), carrying out the data owner's policy."
  },
  {
   "term": "Data Custodian",
   "definition": "Role, usually IT or platform operations, that implements and operates technical safeguards (storage, encryption, backup, access enforcement) for data defined by the owner."
  },
  {
   "term": "Data Controller",
   "definition": "Under the GDPR, the party that determines the purposes and means of processing personal data and is accountable for compliance."
  },
  {
   "term": "Data Sovereignty",
   "definition": "The principle that data is subject to the laws of the jurisdiction that governs where it is held, or that governs the provider holding it."
  },
  {
   "term": "Data Residency",
   "definition": "The physical or geographic location where data is stored or processed."
  },
  {
   "term": "Data Provenance",
   "definition": "A record of where data originated (source, licence, collection method, consent) and, for synthetic data, how it was generated."
  },
  {
   "term": "Data Lineage",
   "definition": "A record of the transformations, movements and downstream uses of data, linking dataset versions to the model versions trained on them."
  },
  {
   "term": "Chain of Custody",
   "definition": "A tamper-evident record of every holder, transfer and change for a dataset or model artifact, supporting integrity and evidentiary use."
  },
  {
   "term": "DPIA",
   "definition": "Data Protection Impact Assessment: the GDPR Art. 35 assessment required before processing likely to result in high risk to individuals."
  },
  {
   "term": "Pseudonymization",
   "definition": "Replacing identifiers so that data cannot be attributed to a person without separately held information. It is still personal data under the GDPR."
  },
  {
   "term": "Differential Privacy",
   "definition": "A mathematical privacy guarantee achieved by adding calibrated noise so that any individual's data has a bounded effect on outputs. Strength is set by ε; smaller ε means stronger privacy (NIST SP 800-226)."
  },
  {
   "term": "Local Differential Privacy",
   "definition": "A differential privacy model in which each user's device adds noise before data is sent, so the collector never sees raw values."
  },
  {
   "term": "Tokenization",
   "definition": "Replacing a sensitive value such as a PAN with a non-sensitive surrogate, with the mapping held in a secured vault. Often used to reduce PCI DSS scope."
  },
  {
   "term": "Clean-Label Poisoning",
   "definition": "A poisoning attack using correctly labeled but crafted samples, which evades label audits."
  },
  {
   "term": "Model Collapse",
   "definition": "Progressive degradation of models trained recursively on model-generated data, in which distribution tails disappear and errors compound."
  },
  {
   "term": "DSPM",
   "definition": "Data Security Posture Management: continuous discovery, classification and exposure assessment of data stores across cloud and AI environments."
  },
  {
   "term": "Cryptographic Erase",
   "definition": "A sanitization method that renders encrypted data unrecoverable by destroying the encryption keys. NIST SP 800-88 Rev. 2 treats it as a purge technique when its preconditions are met."
  },
  {
   "term": "Model Card",
   "definition": "A documentation artifact describing a model's intended uses, out-of-scope uses, evaluation results, limitations and ethical considerations."
  },
  {
   "term": "Model Fingerprinting",
   "definition": "Identifying a model from intrinsic behavioural characteristics, without modifying it, to detect stolen or derived copies."
  },
  {
   "term": "Point-of-Use Verification",
   "definition": "Checking an artifact's signature and hash immediately before it is loaded or used, to detect tampering after signing. This is a general best practice, not a phrase taken from a specific NIST document."
  }
 ]
};
