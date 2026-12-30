// Domain 2: AI Governance, Ethics, Risk & Compliance: study content (original, written for this site)
window.STUDY_DATA = window.STUDY_DATA || {};
window.STUDY_DATA.domain2 = {
 "knowledgeChecks": [
  {
   "id": "kc-d2-1",
   "question": "Which NIST AI RMF function is described as cross-cutting, informing and being infused throughout the other three functions?",
   "options": [
    {
     "text": "MAP",
     "explanation": "Incorrect. MAP establishes the context and identifies risks and impacts for a specific AI system. It is the usual starting point for each system, but it is not the cross-cutting function."
    },
    {
     "text": "MEASURE",
     "explanation": "Incorrect. MEASURE analyzes, tests and tracks the risks identified in MAP. It relies on the policies set by GOVERN rather than spanning the other functions."
    },
    {
     "text": "MANAGE",
     "explanation": "Incorrect. MANAGE prioritizes and treats risks and monitors systems after deployment. It acts on what MAP and MEASURE produce."
    },
    {
     "text": "GOVERN",
     "explanation": "Correct! GOVERN sets the culture, policies, roles, risk tolerance and accountability that the MAP, MEASURE and MANAGE activities depend on, so it applies across the whole lifecycle."
    }
   ],
   "correct": 3
  },
  {
   "id": "kc-d2-2",
   "question": "Under the EU AI Act, an AI system used to evaluate job applicants or to assess the creditworthiness of individuals falls into which category?",
   "options": [
    {
     "text": "Prohibited practice (Article 5)",
     "explanation": "Incorrect. Article 5 bans practices such as social scoring and emotion recognition at work. Hiring and credit tools are allowed, subject to high-risk requirements."
    },
    {
     "text": "High-risk (Annex III)",
     "explanation": "Correct! Annex III lists employment (recruitment and selection) and access to essential private services (creditworthiness of natural persons) as high-risk areas. These systems are permitted but must meet the Chapter III requirements."
    },
    {
     "text": "Transparency-only (Article 50)",
     "explanation": "Incorrect. Article 50 covers disclosure duties such as chatbot notices and deepfake labels. Hiring and credit decisions carry much heavier obligations than disclosure."
    },
    {
     "text": "Minimal risk",
     "explanation": "Incorrect. Minimal-risk systems such as spam filters have no specific obligations. Decisions about jobs and credit significantly affect people's lives."
    }
   ],
   "correct": 1
  },
  {
   "id": "kc-d2-3",
   "question": "How is Annex A of ISO/IEC 42001:2023 structured?",
   "options": [
    {
     "text": "93 controls grouped into four themes",
     "explanation": "Incorrect. That is the structure of ISO/IEC 27001:2022 Annex A (organizational, people, physical, technological), the information security standard."
    },
    {
     "text": "38 reference controls grouped into nine areas, A.2 through A.10",
     "explanation": "Correct! Annex A contains 38 controls, from AI policies (A.2) to third-party and customer relationships (A.10). The organization records which ones apply, and justifies any exclusions, in its Statement of Applicability."
    },
    {
     "text": "Seven trustworthiness characteristics with outcome subcategories",
     "explanation": "Incorrect. The seven trustworthiness characteristics come from the NIST AI RMF, which is not organized as Annex A controls."
    },
    {
     "text": "Four risk tiers, each with mandatory controls",
     "explanation": "Incorrect. Risk tiers are the EU AI Act's approach. ISO/IEC 42001 applies controls based on the organization's own risk assessment."
    }
   ],
   "correct": 1
  },
  {
   "id": "kc-d2-4",
   "question": "NIST groups AI bias into three broad categories. Bias that comes from institutional practices and historical inequities reflected in the data belongs to which category?",
   "options": [
    {
     "text": "Systemic bias",
     "explanation": "Correct! Systemic bias comes from the procedures and practices of institutions and society, for example historical lending patterns, and it flows into datasets and decisions."
    },
    {
     "text": "Computational and statistical bias",
     "explanation": "Incorrect. This category covers errors from non-representative samples, flawed modeling or measurement choices. Those are technical sources rather than institutional ones."
    },
    {
     "text": "Human-cognitive bias",
     "explanation": "Incorrect. This covers how individuals perceive and act on AI outputs, such as automation bias or anchoring, not inequities built into institutions."
    },
    {
     "text": "Confirmation bias",
     "explanation": "Incorrect. Confirmation bias is one example of human-cognitive bias. It is not one of the three top-level categories."
    }
   ],
   "correct": 0
  },
  {
   "id": "kc-d2-5",
   "question": "Which pair of factors does the exam outline name as the basis for assigning use-case risk tiers?",
   "options": [
    {
     "text": "Model parameter count and training cost",
     "explanation": "Incorrect. Model size and cost do not decide risk. A small model that makes parole decisions is riskier than a large model that writes marketing copy."
    },
    {
     "text": "Vendor reputation and contract value",
     "explanation": "Incorrect. These matter for procurement and third-party risk, but the tier comes from the use case's impact and complexity."
    },
    {
     "text": "Human impact and technical complexity",
     "explanation": "Correct! Tiering looks at how seriously the use case can affect people (rights, safety, finances, reversibility) and how complex or autonomous the technology is. Both drive the required level of control."
    },
    {
     "text": "Number of users and development timeline",
     "explanation": "Incorrect. User count can widen the blast radius, but on its own it does not capture the severity of harm. The timeline has nothing to do with risk tier."
    }
   ],
   "correct": 2
  },
  {
   "id": "kc-d2-6",
   "question": "Under the GDPR, which description BEST matches valid consent for using personal data to train an AI model?",
   "options": [
    {
     "text": "Accepted through a general clause in the terms of service",
     "explanation": "Incorrect. A bundled clause in the terms of service usually fails the 'specific' and 'freely given' requirements, especially for a secondary purpose such as model training."
    },
    {
     "text": "Implied when the person's data is publicly available online",
     "explanation": "Incorrect. Public availability does not create consent. Publicly available personal data is still personal data and needs a lawful basis."
    },
    {
     "text": "Freely given, specific, informed and unambiguous, and as easy to withdraw as to give",
     "explanation": "Correct! GDPR consent requires a clear affirmative act tied to a specific purpose, and withdrawal must be as easy as giving consent. Bundled or implied consent fails this test."
    },
    {
     "text": "Assumed unless the person files an objection (opt-out)",
     "explanation": "Incorrect. Silence or a pre-ticked box is not consent. An opt-out model may fit legitimate interest, but that is a different lawful basis with its own balancing test."
    }
   ],
   "correct": 2
  },
  {
   "id": "kc-d2-7",
   "question": "What distinguishes human-on-the-loop (HOTL) oversight from human-in-the-loop (HITL) oversight?",
   "options": [
    {
     "text": "HOTL: the system acts while a human monitors and can intervene. HITL: a human approves each decision before it takes effect.",
     "explanation": "Correct! HITL puts a human approval step in front of every action. HOTL lets the system act while a person supervises and can override or halt it."
    },
    {
     "text": "HOTL needs a human to approve every output before it is released, while HITL only reviews a sample of outputs after they have taken effect",
     "explanation": "Incorrect. This reverses the definitions. Per-decision approval is HITL."
    },
    {
     "text": "HOTL refers to humans labeling training data, while HITL refers to humans monitoring production",
     "explanation": "Incorrect. Data labeling is a separate activity. Both terms describe operational oversight of decisions."
    },
    {
     "text": "HOTL is only used for generative AI, while HITL is only used for predictive models",
     "explanation": "Incorrect. Both oversight models apply to any type of AI. The choice depends on impact, reversibility and volume."
    }
   ],
   "correct": 0
  }
 ],
 "quiz": [
  {
   "question": "What are the four core functions of the NIST AI Risk Management Framework 1.0?",
   "options": [
    "Govern, Identify, Protect, Detect",
    "Plan, Do, Check, Act",
    "Govern, Map, Measure, Manage",
    "Map, Assess, Treat, Monitor"
   ],
   "correct": 2,
   "explanation": "The AI RMF Core has four functions: GOVERN, MAP, MEASURE and MANAGE. Govern-Identify-Protect-Detect is a partial list from the NIST Cybersecurity Framework 2.0. Plan-Do-Check-Act is the improvement cycle behind ISO management-system standards such as ISO/IEC 42001. Map-Assess-Treat-Monitor sounds right but is not NIST's terminology.",
   "subtopic": "2.1"
  },
  {
   "question": "Which of the following is a PROHIBITED practice under Article 5 of the EU AI Act?",
   "options": [
    "Using emotion recognition to monitor employees' engagement during work meetings",
    "Deploying a customer service chatbot that never tells users they are talking to an AI rather than a human agent",
    "Using an AI system to rank job applicants for interviews",
    "Using an AI model to assess the creditworthiness of loan applicants"
   ],
   "correct": 0,
   "explanation": "Inferring emotions in the workplace is prohibited unless it serves medical or safety purposes. Ranking job applicants and credit scoring are high-risk (Annex III): allowed, but heavily regulated. Failing to disclose a chatbot breaches the Article 50 transparency duties, but it is not an Article 5 prohibition.",
   "subtopic": "2.1"
  },
  {
   "question": "In an ISO/IEC 42001 AI management system, which document lists every Annex A control, states whether it is applied, and justifies any exclusions?",
   "options": [
    "AI system impact assessment",
    "AI risk treatment plan",
    "Statement of Applicability",
    "AI policy"
   ],
   "correct": 2,
   "explanation": "The Statement of Applicability (SoA) records each Annex A control decision and its justification, and auditors use it heavily. The risk treatment plan describes how selected risks will be treated. The AI policy states top management's intent. The impact assessment evaluates consequences for individuals and society. None of these three replaces the SoA.",
   "subtopic": "2.1"
  },
  {
   "question": "Which statement BEST describes the legal status of the NIST AI RMF 1.0?",
   "options": [
    "It is binding on organizations that place AI systems on the EU market",
    "It is a certifiable management-system standard, so organizations can be audited against it by accredited certification bodies and receive a certificate",
    "It is mandatory for all US private-sector companies that use AI",
    "It is voluntary guidance that is not specific to any sector, and organizations can adopt it whether or not a regulation requires it"
   ],
   "correct": 3,
   "explanation": "NIST describes the AI RMF as voluntary, rights-preserving, and not tied to any sector or use case. Third-party certification belongs to ISO/IEC 42001. EU market obligations come from the EU AI Act. No US law makes the AI RMF mandatory for private companies in general.",
   "subtopic": "2.1"
  },
  {
   "question": "An AI use-case inventory was completed a year ago. Since then, several systems have changed model or purpose, and the entries are out of date. What is the BEST way to keep the inventory reliable?",
   "options": [
    "Repeat the full company-wide survey every year",
    "Make updating the entry a required step in change approval",
    "Ask employees to report any changes they notice to the governance team",
    "Move the inventory to a dedicated software product"
   ],
   "correct": 1,
   "explanation": "Entries stay current when the update is part of the process that changes the system, and review dates catch what slips through. A yearly survey is out of date soon after it ends. Voluntary reports are incomplete. A new tool holds the same old entries unless the process changes.",
   "subtopic": "2.1"
  },
  {
   "question": "An organization with an ISO/IEC 42001 management system carries out internal audits and a management review of its results. Which phase of the Plan-Do-Check-Act cycle is this?",
   "options": [
    "Plan",
    "Do",
    "Check",
    "Act"
   ],
   "correct": 2,
   "explanation": "The Check phase evaluates performance through monitoring, internal audit and management review. Plan sets objectives and risk treatment. Do runs the planned controls. Act corrects the problems that the checks found and improves the system.",
   "subtopic": "2.1"
  },
  {
   "question": "The statement 'Approved generative AI tools must enforce single sign-on and contractually guarantee zero retention of prompts' is BEST classified as which type of governance document?",
   "options": [
    "Guideline",
    "Procedure",
    "Standard",
    "Policy"
   ],
   "correct": 2,
   "explanation": "A standard sets specific, measurable, mandatory requirements that support a policy. A policy states high-level intent, for example that confidential data may be used only in approved AI tools. A procedure gives step-by-step instructions. A guideline is a recommendation, not a requirement.",
   "subtopic": "2.1"
  },
  {
   "question": "What is the PRIMARY role of AI Champions in an AI governance program?",
   "options": [
    "Promoting approved AI practices inside their business units and bringing new use cases and concerns to governance",
    "Formally accepting residual AI risk on behalf of their business units, since they understand the local use cases better than central governance",
    "Holding executive accountability for the enterprise AI strategy",
    "Carrying out independent audits of AI systems for the board"
   ],
   "correct": 0,
   "explanation": "AI Champions are trained practitioners embedded in business units. They spread good practice and connect teams to governance, which includes surfacing shadow AI. Accepting risk belongs to an accountable owner with the authority to do so. Independent audit needs independence that embedded champions lack. Executive accountability sits with a role such as the Chief AI Officer.",
   "subtopic": "2.1"
  },
  {
   "question": "Which GDPR article gives individuals the right not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects?",
   "options": [
    "Article 22",
    "Article 25",
    "Article 35",
    "Article 17"
   ],
   "correct": 0,
   "explanation": "Article 22 restricts solely automated decisions with legal or similarly significant effects and requires safeguards such as the right to human intervention. Article 17 is the right to erasure, Article 35 requires data protection impact assessments, and Article 25 requires data protection by design and by default.",
   "subtopic": "2.1"
  },
  {
   "question": "A model's overall accuracy is the same for all groups, but it rejects qualified applicants from one ethnic group at twice the rate of others. Which responsible AI principle is MOST directly at issue?",
   "options": [
    "Reliability and safety",
    "Transparency",
    "Privacy and security",
    "Fairness"
   ],
   "correct": 3,
   "explanation": "Unequal error rates that harm a protected group are a fairness problem, even when aggregate accuracy looks the same. Transparency is about disclosing how the system works. Reliability concerns consistent performance in general, and privacy concerns how personal data is handled. Neither describes unequal treatment of a group.",
   "subtopic": "2.2"
  },
  {
   "question": "A data science team removes the race and gender columns from a hiring dataset and declares the model 'fair by design.' What is the MAIN weakness of this approach?",
   "options": [
    "Removing the columns makes the model impossible to explain",
    "Removing the columns always lowers accuracy too much to be acceptable",
    "Removing the columns breaches GDPR's data minimisation and accuracy principles, because the dataset no longer reflects the applicants completely",
    "Other features such as postcode or school can act as proxies and recreate the excluded attributes"
   ],
   "correct": 3,
   "explanation": "Proxy variables let a model rebuild protected characteristics, so outcomes still have to be measured by group. Dropping columns is consistent with data minimisation, not a breach of it. The accuracy effect varies and is not the core problem. Explainability does not depend on whether protected attributes are present.",
   "subtopic": "2.2"
  },
  {
   "question": "Which fairness metric requires both the true-positive rate and the false-positive rate to be equal across groups?",
   "options": [
    "Predictive parity",
    "Demographic parity",
    "Equal opportunity",
    "Equalized odds"
   ],
   "correct": 3,
   "explanation": "Equalized odds requires both error rates to match across groups. Equal opportunity is a looser version that only requires equal true-positive rates. Demographic parity compares positive outcome rates without looking at true labels. Predictive parity compares precision, meaning how often a positive prediction turns out to be correct in each group.",
   "subtopic": "2.2"
  },
  {
   "question": "A loan applicant who was declined by an AI model asks why. Which response BEST addresses explainability rather than general transparency?",
   "options": [
    "Giving the main factors behind this decision and what would have needed to change for approval",
    "Publishing the organization's responsible AI principles on its website",
    "Publishing the model card that describes the model's intended use and limitations",
    "Telling the applicant that an AI system was used in the decision and giving the name and version of the model that scored the application"
   ],
   "correct": 0,
   "explanation": "Explainability is about why a particular output happened. Reason codes and counterfactuals answer that for this applicant. Model cards, disclosing that AI is used, and published principles are transparency measures about the system in general. They are useful, but they don't explain this decision.",
   "subtopic": "2.2"
  },
  {
   "question": "Several insurers in one market license the same third-party risk model. Which concern is a SYSTEMIC impact, rather than a risk confined to one organization?",
   "options": [
    "One insurer's integration adds latency to quote generation",
    "Correlated errors could exclude the same people from coverage across the whole market",
    "The model might overfit one insurer's historical claims data",
    "An employee at one of the insurers could misuse privileged access to the model's outputs to look up the risk scores of individual customers"
   ],
   "correct": 1,
   "explanation": "When many organizations rely on one model, its errors and biases repeat across a sector (algorithmic monoculture), and affected people have nowhere else to turn. Latency, insider misuse and overfitting to one firm's data are real risks, but each stays within a single organization's deployment.",
   "subtopic": "2.2"
  },
  {
   "question": "Which assessment question BEST captures the 'blast radius' of an AI agent?",
   "options": [
    "How much did it cost to develop and deploy the agent?",
    "How likely is it that an attacker will target the agent this year, given its exposure to external content and its value as a target?",
    "How accurate is the agent on the evaluation benchmark?",
    "If the agent is compromised or wrong, which systems, data and people could its actions or access affect?"
   ],
   "correct": 3,
   "explanation": "Blast radius measures how far harm can spread through the agent's permissions, connected tools and users. Likelihood of attack is a separate factor in risk scoring. Benchmark accuracy tells you about error rates, not reach. Development cost has nothing to do with harm.",
   "subtopic": "2.3"
  },
  {
   "question": "A fraud model flags 0.5% of 4 million monthly transactions as fraudulent, and most of those flags are false positives that block legitimate customers. Which approach BEST quantifies this risk for decision-makers?",
   "options": [
    "Turn error rates into expected volumes and costs, such as blocked customers per month, churn and handling cost",
    "Report the model's area under the ROC curve on the test set",
    "Report the model's overall accuracy percentage and precision on last quarter's labeled transactions, with month-over-month trends",
    "Report the number of MITRE ATLAS techniques that apply to the model"
   ],
   "correct": 0,
   "explanation": "Risk quantification turns model behavior into business impact at production scale: 0.5% of 4 million is 20,000 flags a month. Accuracy and AUC are technical metrics that hide the size of the harm. Counting ATLAS techniques describes the threat landscape, not the cost of this error pattern.",
   "subtopic": "2.3"
  },
  {
   "question": "Which capability would MOST increase the impact rating in an AI system impact assessment?",
   "options": [
    "Producing draft text that a human edits before publishing",
    "Read-only access to internal documentation for employees",
    "The use of a much larger foundation model than the previous version, with more parameters and a broader range of capabilities",
    "The ability to carry out irreversible actions, such as payments, without human approval"
   ],
   "correct": 3,
   "explanation": "Autonomous, irreversible actions remove the chance to catch errors and raise the severity of harm. That is why the outline lists autonomous actions under impact assessment. Model size alone does not determine impact. Read-only internal access and human-edited drafts both lower impact.",
   "subtopic": "2.3"
  },
  {
   "question": "Which event should trigger a reassessment of an AI system's risk even though the organization changed none of its own code?",
   "options": [
    "The model's API key is rotated on its normal schedule",
    "The model vendor silently replaces the underlying model with a new version",
    "A new engineer joins the team that maintains the system and is granted the same production access as the rest of the team",
    "The monthly performance dashboard is published on time"
   ],
   "correct": 1,
   "explanation": "A change to the model, including a vendor update you didn't make, can change behavior, safety and bias, so it is a standard reassessment trigger. Routine key rotation, a staffing change and scheduled reporting do not change how the system behaves.",
   "subtopic": "2.3"
  },
  {
   "question": "Who should formally accept the residual risk of a new customer-facing AI system?",
   "options": [
    "The security architect who reviewed the design, because security risk is the dominant risk in customer-facing AI",
    "The lead data scientist who built the model",
    "The accountable business owner who has the delegated authority for that level of risk",
    "The AI vendor that supplies the model"
   ],
   "correct": 2,
   "explanation": "Risk acceptance belongs to an owner with the authority and accountability for the business outcome, and it must be documented. Builders and reviewers advise, but they should not accept risk they don't own. A vendor cannot accept risk on the deploying organization's behalf.",
   "subtopic": "2.3"
  },
  {
   "question": "Which statement about transferring AI risk to a vendor through contract indemnities or insurance is MOST accurate?",
   "options": [
    "It can shift some financial consequences, but the deploying organization stays accountable for its use of the AI",
    "It moves both the financial exposure and the regulatory accountability to the vendor for any harm caused by the vendor's model",
    "It removes the need to monitor the vendor's AI after deployment",
    "It is a form of risk avoidance because the organization no longer owns the risk"
   ],
   "correct": 0,
   "explanation": "Risk transfer moves part of the financial impact, but regulators and affected people still hold the deployer accountable. Transfer is not avoidance, since the activity continues. Ongoing monitoring is still needed because the harm can still happen.",
   "subtopic": "2.3"
  },
  {
   "question": "What does ISO/IEC 23894:2023 provide?",
   "options": [
    "A list of prohibited AI practices with associated fines",
    "Certifiable requirements for an AI management system",
    "Requirements for the bodies that audit and certify organizations' AI management systems against ISO/IEC 42001",
    "Guidance on managing AI-specific risk, built on the ISO 31000 risk management principles"
   ],
   "correct": 3,
   "explanation": "ISO/IEC 23894 is guidance that adapts ISO 31000 risk management to AI. The certifiable AIMS requirements are in ISO/IEC 42001. Requirements for certification bodies are in ISO/IEC 42006. Prohibitions and fines come from the EU AI Act, not from an ISO standard.",
   "subtopic": "2.3"
  },
  {
   "question": "A US hospital, which is a HIPAA covered entity, wants a cloud LLM vendor to summarize clinical notes containing PHI. What must be in place BEFORE any PHI is sent?",
   "options": [
    "A fundamental rights impact assessment",
    "A business associate agreement with the vendor",
    "A mutual non-disclosure agreement covering all confidential information",
    "The vendor's SOC 2 Type II report"
   ],
   "correct": 1,
   "explanation": "HIPAA requires a business associate agreement before a vendor creates, receives or maintains PHI for a covered entity. An NDA lacks the required HIPAA terms. A SOC 2 report is useful evidence for due diligence but does not meet the legal requirement. A fundamental rights impact assessment is an EU AI Act duty for certain deployers of high-risk systems, not a HIPAA requirement.",
   "subtopic": "2.4"
  },
  {
   "question": "Engineers paste ITAR-controlled technical drawings into a public AI chatbot that is hosted and supported outside the United States. What is the PRIMARY compliance concern?",
   "options": [
    "The drawings may infringe the chatbot provider's copyright",
    "The chatbot may give biased answers about the drawings",
    "The data may have been exported without authorization",
    "The chatbot may hallucinate incorrect specifications"
   ],
   "correct": 2,
   "explanation": "Releasing export-controlled technical data to a foreign-hosted service, or to foreign persons who can access it, can count as an unauthorized export, which has serious penalties. Copyright, bias and hallucination are secondary or irrelevant compared with the export-control violation.",
   "subtopic": "2.4"
  },
  {
   "question": "What does 'regulatory contamination' mean in AI data management?",
   "options": [
    "A regulator ordering an organization to delete a model",
    "Regulated data flowing into a shared model or data store, so the whole asset inherits the strictest obligations that apply",
    "Training data drifting away from production data over time",
    "An attacker inserting malicious or mislabeled records into a training set so that the model's behavior changes in regulated decisions"
   ],
   "correct": 1,
   "explanation": "Mixing PHI, export-controlled data or personal data under specific jurisdictions into a shared model or vector store can put the entire asset under those rules. Inserting malicious records is data poisoning. Distribution drift is a model quality problem. A deletion order may be a consequence, but it is not the definition.",
   "subtopic": "2.4"
  },
  {
   "question": "A customer whose records were used to train a model makes a valid GDPR erasure request. Which statement is MOST accurate?",
   "options": [
    "The request can be refused, because training was carried out under legitimate interest and erasure does not apply to data that has already been used for training",
    "Deleting the source records does not remove what the model learned from them, so retraining, unlearning or output suppression must be considered",
    "Trained models are exempt from erasure requests under the GDPR",
    "Deleting the source records fully satisfies the request, because the model stores no personal data"
   ],
   "correct": 1,
   "explanation": "Models can memorize and regurgitate training data, and the EDPB says models trained on personal data are not automatically anonymous. Deleting only the source may leave personal data in the model, and there is no general exemption for models. Legitimate interest does not automatically override erasure rights.",
   "subtopic": "2.4"
  },
  {
   "question": "A startup plans to scrape public social media profiles of EU residents to train a model, arguing that the data is public. Under the GDPR, which statement is correct?",
   "options": [
    "Publicly available personal data is still personal data, so a lawful basis, transparency and respect for data subject rights are still required",
    "Public data falls outside the GDPR as long as it is not sold",
    "Scraping is lawful whenever the website's robots.txt file and terms of service do not forbid it, because the publisher has then permitted reuse of the profile data",
    "Only special-category data that is public needs a lawful basis"
   ],
   "correct": 0,
   "explanation": "The GDPR applies to personal data however it was obtained. Scraping needs a lawful basis (often legitimate interest with a balancing test), notice, and a way to honor objections. Not selling the data, the data not being special-category, and robots.txt permissions do not remove GDPR obligations.",
   "subtopic": "2.4"
  },
  {
   "question": "Under the EU AI Act, which copyright-related obligations apply to providers of general-purpose AI models?",
   "options": [
    "Registering every training dataset with the EU Intellectual Property Office",
    "Keeping a policy to comply with EU copyright law, including rights holders' opt-outs, and publishing a summary of the content used for training",
    "Getting an individual license from every author whose work appears in the training data",
    "No copyright obligations, because training on publicly accessible web content is covered by the fair use doctrine that applies in all EU member states"
   ],
   "correct": 1,
   "explanation": "Article 53 requires GPAI providers to keep a copyright compliance policy, which includes respecting machine-readable text-and-data-mining opt-outs, and to publish a sufficiently detailed training-content summary. Individual licenses and dataset registration are not required. 'Fair use' is a US doctrine; the EU relies on specific exceptions instead.",
   "subtopic": "2.4"
  },
  {
   "question": "Which item would an AI Bill of Materials (AIBOM) contain that a traditional SBOM typically does not?",
   "options": [
    "The base image, OS packages and runtime versions of the container that serves the model",
    "The license of a third-party software package",
    "The version of an open-source logging library",
    "The model name, version and hash, and the provenance of its training datasets"
   ],
   "correct": 3,
   "explanation": "An AIBOM extends software inventories to AI-specific components such as models, weights, datasets, fine-tunes and adapters. CycloneDX (ML-BOM) and the SPDX 3.0 AI and Dataset profiles support this. Library versions, package licenses and container images are already standard SBOM content.",
   "subtopic": "2.5"
  },
  {
   "question": "An organization adopts a hosted AI assistant (SaaS). Under a typical shared responsibility model, which remains the CUSTOMER's responsibility?",
   "options": [
    "Controlling who can use the assistant and what data they enter into it",
    "Patching the GPU hosts the model runs on",
    "Securing the model weights and serving infrastructure",
    "Maintaining and tuning the content safety filters that are built into the provider's hosted platform"
   ],
   "correct": 0,
   "explanation": "Even in SaaS, the customer owns identity and access, its data, its usage policy and how outputs are used. Model weights, infrastructure, host patching and platform safety filters are the provider's responsibility in a SaaS model.",
   "subtopic": "2.5"
  },
  {
   "question": "A company ends its contract with an AI vendor that stored its prompts, embeddings and a model fine-tuned on its data. What gives the BEST assurance that the vendor no longer holds this data?",
   "options": [
    "The vendor's current ISO/IEC 27001 certificate, which covers its data-handling processes",
    "Confirmation that the company's user accounts have been closed",
    "A written deletion statement that covers backups, embeddings and the fine-tuned model",
    "A final invoice showing that the storage charges have stopped"
   ],
   "correct": 2,
   "explanation": "Data lives on in copies and in things derived from it, so the deletion duty and the proof must name them. A certificate describes the vendor's processes, not what happened to this data. Closed accounts and stopped charges show that the service ended, not that anything was deleted.",
   "subtopic": "2.5"
  },
  {
   "question": "Which contract term is BEST described as a security SLA for an AI service, rather than a functional or availability SLA?",
   "options": [
    "Median response latency will stay under two seconds",
    "The API will be available 99.9% of the time each month, with service credits if the vendor misses that target",
    "The vendor will remediate critical vulnerabilities in the service within a defined number of days",
    "The vendor will support at least 100 concurrent sessions per tenant"
   ],
   "correct": 2,
   "explanation": "Security SLAs commit the vendor to measurable security performance, such as vulnerability remediation times, notification windows or log availability. Uptime, latency and concurrency are availability and performance commitments.",
   "subtopic": "2.5"
  },
  {
   "question": "Before sending confidential business data to a generative AI vendor, which due diligence question is MOST important?",
   "options": [
    "How does the vendor's model score on public reasoning and safety benchmarks compared with its main competitors?",
    "What features are on the vendor's product roadmap for next year?",
    "Is customer data used to train or improve the vendor's models, and how long is it retained?",
    "How many parameters does the vendor's largest model have?"
   ],
   "correct": 2,
   "explanation": "Data use and retention decide whether your confidential data could leak into other customers' outputs or stay exposed in the vendor's systems. Parameter count, benchmark scores and the roadmap matter for capability, not for protecting the data.",
   "subtopic": "2.5"
  },
  {
   "question": "A card issuer's AI blocks suspected fraudulent transactions in milliseconds. Blocks are easy to reverse when a customer calls. Which oversight model is MOST appropriate?",
   "options": [
    "Human-on-the-loop, with analysts monitoring patterns and able to change thresholds or halt the system",
    "Oversight carried out only through an annual external audit",
    "Human-in-the-loop, with a fraud analyst reviewing and approving each block before it takes effect on the customer's card",
    "No human oversight, because the decisions are reversible"
   ],
   "correct": 0,
   "explanation": "High-volume, time-critical and reversible decisions suit HOTL: the system acts while humans supervise and can intervene. HITL approval for every transaction is impractical at millisecond speed. Reversible decisions still need monitoring for drift and bias. An annual audit is not operational oversight.",
   "subtopic": "2.6"
  },
  {
   "question": "Under the NIST AI RMF, MANAGE 2.4 calls for mechanisms, and assigned responsibilities, to supersede, disengage or deactivate AI systems that perform inconsistently with their intended use. Which governance element does this MOST directly support?",
   "options": [
    "Decision logging",
    "Intervention and override authority",
    "Training effectiveness measurement",
    "Use-case risk tiering"
   ],
   "correct": 1,
   "explanation": "Superseding, disengaging or deactivating a system means having the ability and the assigned authority to intervene or shut it down. Decision logs make decisions traceable but don't stop the system. Risk tiering happens earlier. Training metrics are unrelated.",
   "subtopic": "2.6"
  },
  {
   "question": "An exception lets a team use an unapproved AI tool for a pilot project. Which element MOST ensures the exception record stays an effective control?",
   "options": [
    "A detailed description of the tool's features, the pilot's objectives and the business benefits expected from it",
    "A named approver, documented compensating controls and an expiry date that forces review",
    "A list of every employee who might use the tool",
    "A screenshot of the tool's terms of service"
   ],
   "correct": 1,
   "explanation": "An exception is controlled risk acceptance. It needs accountability (approver), mitigation (compensating controls) and a time limit, or it quietly becomes permanent. Feature descriptions, user lists and terms of service may be useful context, but they don't make the exception governable.",
   "subtopic": "2.6"
  },
  {
   "question": "Which data source is MOST effective for discovering employees' use of unsanctioned web-based AI tools?",
   "options": [
    "Secure web gateway, DNS and CASB logs showing traffic to AI services",
    "Static code analysis of internal applications",
    "Results from authenticated vulnerability scans of servers",
    "Endpoint asset inventory records listing the software installed on company laptops"
   ],
   "correct": 0,
   "explanation": "Web-based shadow AI shows up in network and cloud-access telemetry. Vulnerability scans, code analysis and hardware inventories do not show which SaaS AI services users visit. Expense reviews and surveys help as supplementary sources.",
   "subtopic": "2.6"
  },
  {
   "question": "The team that built the access controls for an AI platform offers to audit them, because it knows them best. What is the BEST response?",
   "options": [
    "Accept, because knowledge of the controls matters most in an audit",
    "Use an auditor who did not build or run the controls",
    "Accept, if the team's manager signs the final report",
    "Skip the audit, because the controls were tested when they were built"
   ],
   "correct": 1,
   "explanation": "People who built a control are poorly placed to find its faults, so an audit needs independence. The team still helps by explaining the design and providing evidence. A manager's signature does not make the team independent. Tests at build time do not show that the controls still work today.",
   "subtopic": "2.6"
  },
  {
   "question": "The EU AI Act requires high-risk AI systems to be designed for effective human oversight. Which capability BEST reflects that requirement?",
   "options": [
    "Users are shown a notice that AI is involved",
    "Developers can retrain the model whenever accuracy drops",
    "Every input and output is logged automatically so that a reviewer can examine any individual decision during the next annual audit cycle",
    "The people assigned to oversight can understand the system's limits, interpret its outputs, override them, and stop the system"
   ],
   "correct": 3,
   "explanation": "Article 14 oversight means overseers can understand the system's capacities and limits, watch out for automation bias, interpret outputs, decide not to use them or override them, and interrupt the system. Logging supports traceability. Retraining is a development activity. A notice is a transparency measure, not oversight.",
   "subtopic": "2.6"
  },
  {
   "question": "The training budget for this quarter covers only one group. A skills assessment found gaps in all four. Which group should be trained FIRST?",
   "options": [
    "Marketing staff who use an approved tool to draft social media posts",
    "New employees who have not used any of the company's AI tools yet",
    "Developers who are experimenting with AI in an isolated test environment",
    "Staff who review and can override a high-risk system's decisions"
   ],
   "correct": 3,
   "explanation": "Skills gaps are ranked by risk. Reviewers of a high-risk system are the control that protects people from its errors, so a gap there does the most harm. Marketing drafts are low risk, new employees have no exposure yet, and an isolated test environment limits what a mistake can do.",
   "subtopic": "2.7"
  },
  {
   "question": "An organization begins an AI skills gap analysis for staff who operate AI systems. What should it do FIRST?",
   "options": [
    "Run a phishing simulation that uses AI-generated emails",
    "Buy a library of AI e-learning courses and assign the introductory path to all staff who work with AI systems",
    "Define the competencies each role needs to operate and oversee AI safely",
    "Rank employees by their self-rated AI proficiency"
   ],
   "correct": 2,
   "explanation": "A gap analysis compares required competencies with current ones, so the target competencies per role must be defined first. Buying content before you know the gaps wastes effort. Self-ratings are unreliable. A phishing simulation tests one behavior and is not a competency baseline.",
   "subtopic": "2.7"
  },
  {
   "question": "A company approves an AI coding assistant for 300 developers. The annual security awareness course is due in nine months. What is the BEST approach to training?",
   "options": [
    "Wait for the annual course so that all staff receive the same content at the same time",
    "Email the vendor's user guide to all developers and record it as completed training",
    "Train developers on the tool's risks before granting access, using examples from their own work",
    "Let developers use the tool first, then train only those who cause an incident"
   ],
   "correct": 2,
   "explanation": "Training should follow changes in tools and roles, and it should come before access. Waiting nine months leaves people using the tool without guidance. A vendor guide covers features, not the company's rules or risks. Training only after incidents accepts harm that could have been avoided.",
   "subtopic": "2.7"
  },
  {
   "question": "An internal auditor asks a team to show that its quarterly bias tests of a hiring model were really carried out. Which evidence is BEST?",
   "options": [
    "Dated results showing the model version, the data and the reviewer",
    "A statement from the team lead that all of the tests were completed on time",
    "The written procedure that explains how each quarterly bias test should be done",
    "A dashboard showing that the model currently meets its fairness target"
   ],
   "correct": 0,
   "explanation": "An auditor needs evidence that the control operated, tied to a date, a version and a person. A statement is a claim without proof. A procedure shows what should happen, not what did. A dashboard shows today's result and says nothing about the earlier quarters.",
   "subtopic": "2.6"
  }
 ],
 "exam": [
  {
   "question": "A multinational manufacturer has found that more than 40 teams are building or buying AI capabilities on their own. Nobody can say which systems process personal data or make decisions about customers, and the general counsel expects a regulator inquiry next quarter. The CISO has been asked to lead AI governance. What should the CISO do FIRST?",
   "options": [
    "Hire an external body to certify the organization against ISO/IEC 42001",
    "Set up a centralized AI use-case inventory with a named owner, data categories and a preliminary risk tier for each system",
    "Deploy a proxy rule that blocks all external AI services enterprise-wide until a governance program, acceptable-use policy and approval workflow are fully in place",
    "Write detailed technical hardening standards for each AI tool currently in use"
   ],
   "correct": 1,
   "explanation": "Visibility comes first. Without an inventory you can't tier risk, answer the regulator, or decide where controls are needed. Blocking everything disrupts the business and gives no insight. Certification requires an AIMS that doesn't exist yet. Tool-specific standards come after you know what is in use and how risky it is.",
   "subtopic": "2.1"
  },
  {
   "question": "A US-based software company sells a résumé-screening AI to employers in Germany and France. It has no EU offices and believes the EU AI Act doesn't apply to it. Which response is MOST accurate?",
   "options": [
    "The Act applies, because it covers providers that place AI systems on the EU market wherever they are established, and recruitment screening is a high-risk use",
    "The Act applies only if the company voluntarily adopts the NIST AI RMF",
    "Only the GDPR applies, because an AI system that processes applicants' personal data is governed by data protection law rather than by product-safety style AI regulation",
    "The Act applies only to companies established in an EU member state"
   ],
   "correct": 0,
   "explanation": "The AI Act reaches providers outside the EU who place systems on the EU market or whose output is used in the EU, and recruitment is an Annex III high-risk area. Establishment in the EU is not required. The GDPR may apply as well, but it doesn't displace the AI Act. Voluntary frameworks have no bearing on whether the Act applies.",
   "subtopic": "2.1"
  },
  {
   "question": "An enterprise wants independent, third-party evidence it can show customers that its AI governance meets a recognized international standard. Which option BEST meets this goal?",
   "options": [
    "Adopting the NIST AI 600-1 Generative AI Profile",
    "A statement in the annual report that the company follows responsible AI principles",
    "Certification of its AI management system against ISO/IEC 42001 by an accredited certification body",
    "A detailed self-assessment against all NIST AI RMF subcategories, signed by the CISO and published on the company's trust center website"
   ],
   "correct": 2,
   "explanation": "ISO/IEC 42001 is a certifiable management-system standard, and accredited certification gives independent assurance. ISO/IEC 42006 sets the requirements for the bodies that certify. A NIST AI RMF self-assessment and adopting AI 600-1 are voluntary and not independently certified. A statement of principles is not evidence of an operating control system.",
   "subtopic": "2.1"
  },
  {
   "question": "A bank buys a credit-scoring AI system from a specialist vendor and uses it, unmodified, to decide on consumer loans in the EU. Under the EU AI Act, how is the bank PRIMARILY classified, and what follows from that?",
   "options": [
    "As an importer, which must verify that the vendor's CE marking is in place",
    "As the provider, because it makes the final lending decisions, so it must perform the conformity assessment and draw up the technical documentation before first use",
    "As a deployer, which must use the system according to its instructions, assign competent human oversight, monitor operation and keep logs",
    "As a minimal-risk user with no specific obligations"
   ],
   "correct": 2,
   "explanation": "An organization that uses a high-risk system under its own authority is a deployer. Deployers have their own duties, including human oversight, monitoring and log retention, and for credit scoring a fundamental rights impact assessment. Conformity assessment and technical documentation fall on the provider. An importer places a non-EU provider's system on the EU market. Credit scoring is high-risk, not minimal.",
   "subtopic": "2.1"
  },
  {
   "question": "A retailer licenses a third-party high-risk AI system for workforce scheduling and performance evaluation. It then fine-tunes the system substantially on its own data, changes its intended purpose, and sells it to other companies under the retailer's own brand. Under the EU AI Act, what is the MOST significant consequence?",
   "options": [
    "The retailer stays a deployer, because provider status under the Act depends on who originally trained the base model, not on later fine-tuning or branding",
    "The original vendor keeps all provider obligations, because it built the base system",
    "The system becomes a general-purpose AI model and is no longer high-risk",
    "The retailer is likely treated as a provider of the high-risk system and takes on provider obligations such as conformity assessment"
   ],
   "correct": 3,
   "explanation": "Under Article 25, a distributor, importer or deployer that puts its own name or trademark on a high-risk system, or substantially modifies it, becomes its provider and inherits provider duties. The original vendor does not keep sole responsibility for the modified, rebranded product. Fine-tuning a high-risk system does not turn it into a GPAI model and does not remove its high-risk status.",
   "subtopic": "2.1"
  },
  {
   "question": "Under the EU AI Act, which obligation applies to providers of general-purpose AI models WITH systemic risk but NOT to all GPAI providers?",
   "options": [
    "Carrying out model evaluations, including adversarial testing, and reporting serious incidents",
    "Keeping a policy to comply with EU copyright law",
    "Publishing a summary of the content used for training",
    "Drawing up and keeping current technical documentation of the model, including its training and testing process, for the AI Office"
   ],
   "correct": 0,
   "explanation": "Article 55 adds systemic-risk duties: evaluation including adversarial testing, assessing and mitigating systemic risks, tracking and reporting serious incidents, and adequate cybersecurity. Technical documentation, a copyright policy and a training-content summary apply to all GPAI providers under Article 53.",
   "subtopic": "2.1"
  },
  {
   "question": "A CIO proposes governing all new AI systems through the existing IT change advisory board, using the same release checklist as other applications. Each system would be tested once before go-live. What is the MOST significant gap in this proposal?",
   "options": [
    "The standard release checklist probably lacks a tested rollback plan, and AI releases are harder to roll back once users and downstream systems depend on model outputs in production",
    "AI systems should not go through change management at all",
    "Change advisory boards meet too rarely to approve AI releases",
    "It assumes behavior is fixed at release, but AI behavior can drift and depends on data, so ongoing evaluation, reassessment triggers and ethics and legal stakeholders are needed"
   ],
   "correct": 3,
   "explanation": "Traditional IT governance assumes deterministic behavior that is verified once. AI needs continuous monitoring for drift, bias and data changes, plus wider stakeholder input on societal and ethical impact. Meeting frequency and rollback planning are secondary details. AI still needs change management; it just isn't enough on its own.",
   "subtopic": "2.1"
  },
  {
   "question": "Employees say the company's 45-page AI policy is unreadable. It mixes executive principles, specific tool configuration settings and step-by-step request instructions, and it needs board re-approval every time a setting changes. What is the BEST way to restructure it?",
   "options": [
    "A short board-approved policy, separate standards for mandatory technical requirements, and procedures for operational steps, each owned and updated at the right level",
    "Replace the policy with guidelines so employees can apply their own judgment",
    "Move all AI rules into the general information security policy so that a single, familiar document governs every technology risk and employees have only one place to look",
    "Keep one document but add a table of contents and an executive summary"
   ],
   "correct": 0,
   "explanation": "Separating the layers lets executives approve stable intent while standards and procedures change at the right level of authority. Guidelines alone are not enforceable. A table of contents doesn't fix the approval bottleneck. Folding everything into the infosec policy loses AI-specific coverage such as fairness and oversight.",
   "subtopic": "2.1"
  },
  {
   "question": "The board asks which single role should be accountable for the organization's overall AI strategy, AI risk posture and governance program. Which role is the BEST fit?",
   "options": [
    "AI Champion in the largest business unit",
    "AI Ethics Officer",
    "Chief AI Officer",
    "Lead machine learning engineer"
   ],
   "correct": 2,
   "explanation": "The Chief AI Officer is the executive accountable for enterprise AI strategy and governance; US federal agencies, for example, must designate one. The AI Ethics Officer focuses on ethical review and fairness. The ML lead and AI Champions are practitioners who lack enterprise-wide accountability.",
   "subtopic": "2.1"
  },
  {
   "question": "An AI Ethics Officer reports to the VP of Product, whose bonus depends on on-time AI launches. The officer has twice raised fairness concerns that were set aside to meet release dates. What is the BEST governance correction?",
   "options": [
    "Give the Ethics Officer additional fairness testing tools",
    "Require product managers to complete ethics training",
    "Change the VP's bonus plan so that it rewards the number of ethics reviews completed for each launch, aligning the VP's incentives with ethical oversight",
    "Give the role an independent reporting line, such as to the risk committee or board, with documented authority to escalate or block high-risk launches"
   ],
   "correct": 3,
   "explanation": "The root problem is a conflict of interest: oversight reports to the person whose incentives it constrains. Independence and defined escalation authority fix that. Tools and training don't address the override problem. Rewarding the number of reviews encourages volume, not effective challenge.",
   "subtopic": "2.1"
  },
  {
   "question": "During pre-deployment testing of a hiring model, 30% of male applicants and 18% of female applicants are recommended for interview. The product team wants to launch next week. Total applicant volume is high, and the model will screen every application. What should the security and governance lead do?",
   "options": [
    "Launch with a disclaimer that a human makes the final decision",
    "Treat the 0.6 selection-rate ratio as evidence of potential adverse impact and require investigation, mitigation and re-testing before launch",
    "Switch to equal opportunity or another fairness metric that the model already passes, document the choice in the model card, and launch on schedule",
    "Remove the gender field from the inputs and launch if accuracy is unchanged"
   ],
   "correct": 1,
   "explanation": "Eighteen divided by thirty is 0.6, well below the common four-fifths (0.8) screening threshold, so the model needs root-cause analysis, including proxy features, and mitigation before it screens every applicant. A disclaimer doesn't reduce the harm. Removing the gender field leaves proxies in place. Choosing a metric because the model passes it ('metric shopping') hides the problem instead of fixing it.",
   "subtopic": "2.2"
  },
  {
   "question": "A data science team reports that its lending model cannot satisfy equalized odds and predictive parity at the same time, because default rates differ between the groups. What is the MOST appropriate governance response?",
   "options": [
    "Drop fairness testing for this model, because the requirements conflict",
    "Choose the fairness criterion that best fits the harm and context, with stakeholder input, and document the rationale and the residual disparity that was accepted",
    "Pick whichever metric produces the highest overall accuracy",
    "Require the team to keep tuning hyperparameters and collecting data until both metrics are satisfied, since regulators expect every fairness criterion to be met at the same time"
   ],
   "correct": 1,
   "explanation": "When base rates differ, these criteria generally can't all hold at once, so selecting one is a values decision that must be made and recorded by accountable people. Endless tuning won't resolve a mathematical conflict. Abandoning testing removes oversight. Accuracy is not a fairness criterion.",
   "subtopic": "2.2"
  },
  {
   "question": "Which training content is MOST important specifically for human-in-the-loop reviewers of high-risk AI decisions?",
   "options": [
    "Secure coding and data-handling practices for the ML pipelines that produce the models they review",
    "General phishing awareness",
    "Board-level briefings on regulatory penalty exposure",
    "Recognizing automation bias, knowing when and how to override, and escalation procedures"
   ],
   "correct": 3,
   "explanation": "Reviewers' effectiveness depends on challenging AI outputs and using their override authority properly. Secure coding is for developers, regulatory exposure briefings are for executives, and phishing awareness is baseline training for everyone. None of these addresses the reviewer's oversight role.",
   "subtopic": "2.7"
  },
  {
   "question": "A provider of a high-risk AI system wants to collect applicants' ethnicity so it can test the model for bias. The privacy team objects that ethnicity is special-category data under the GDPR. Which approach is MOST appropriate?",
   "options": [
    "Skip bias testing, because collecting the data would be unlawful",
    "Rely on the AI Act provision allowing strictly necessary processing of special-category data for bias detection and correction, with safeguards such as pseudonymization, restricted access and deletion",
    "Infer ethnicity from applicants' names and postcodes with a separate model, so that no special-category data is ever collected from applicants and no notice or legal basis is needed for the bias testing",
    "Add a consent clause about ethnicity to the general terms and conditions"
   ],
   "correct": 1,
   "explanation": "Article 4a of the AI Act, which replaced Article 10(5) in 2026, allows special-category data to be processed to detect and correct bias where strictly necessary and subject to strong safeguards. It also reaches beyond high-risk systems in narrower cases. Covert inference is still processing of special-category data and lacks transparency. Skipping testing leaves bias undetected. Consent buried in the terms of service is not freely given or specific.",
   "subtopic": "2.2"
  },
  {
   "question": "A voice-controlled banking assistant consistently fails to understand customers with speech impairments, who then cannot complete transactions. Which responsible AI principle is MOST directly at stake?",
   "options": [
    "Privacy and security",
    "Transparency",
    "Accountability",
    "Inclusiveness"
   ],
   "correct": 3,
   "explanation": "Inclusiveness means designing so that people of all abilities and backgrounds can use and benefit from AI, and excluding users with disabilities breaches it. Transparency concerns disclosure, accountability concerns ownership of outcomes, and privacy concerns data protection. None of those is the core failure here.",
   "subtopic": "2.2"
  },
  {
   "question": "A regulated lender must give applicants specific reasons for adverse credit decisions. The data science team proposes replacing an interpretable scorecard with a deep ensemble that is 2% more accurate. Its explanations would come from a post-hoc attribution tool whose results vary between runs. What should the governance committee do?",
   "options": [
    "Keep the interpretable approach unless the complex model's explanations can be shown to be faithful and stable, and document the tradeoff decision",
    "Approve the ensemble, because higher accuracy always serves applicants better",
    "Approve the ensemble and give applicants a standard list of the factors the model generally considers, which satisfies the requirement to give reasons",
    "Approve both and let each loan officer choose which model to use"
   ],
   "correct": 0,
   "explanation": "When accurate reasons are a legal and ethical requirement, unreliable explanations are a material risk, and the accuracy gain must be weighed against them openly. Higher accuracy doesn't make an unexplainable decision acceptable. Generic reasons fail the requirement for specific reasons. Letting each officer choose creates inconsistent and ungoverned decisions.",
   "subtopic": "2.2"
  },
  {
   "question": "A team plans to retrain a large model every week, although business metrics show that monthly retraining performs just as well. The sustainability lead raises concerns about energy use. What is the BEST governance response?",
   "options": [
    "Let the cloud provider decide the retraining schedule",
    "Approve weekly retraining, because energy use is an operating cost for finance to manage and sits outside the scope of AI risk and ethics governance",
    "Ban retraining entirely to minimize energy use",
    "Include compute and energy footprint in the impact assessment, and approve the retraining frequency that meets the business need at the lowest footprint"
   ],
   "correct": 3,
   "explanation": "Responsible AI includes environmental impact as a societal tradeoff. When there is no performance benefit, the lower-impact option is justified, and the decision should be documented. Ignoring sustainability, banning retraining (which risks drift) and delegating the choice to a vendor are all poor governance.",
   "subtopic": "2.2"
  },
  {
   "question": "A company plans to deploy an AI procurement agent. It reads incoming vendor emails, compares quotes, and can issue purchase orders of up to $50,000 through the ERP system without human approval. The agent uses a mid-sized model, and about 30 buyers will use it. During the impact assessment, which factor should MOST drive the risk tier upward?",
   "options": [
    "The market share of the model's vendor",
    "The number of buyers who will rely on the agent day to day, since a larger user population multiplies how often its errors occur",
    "The size of the model compared with alternatives",
    "The combination of untrusted email input with the authority to commit funds autonomously and irreversibly"
   ],
   "correct": 3,
   "explanation": "Untrusted content, such as an injected instruction in an email, that can trigger autonomous financial actions creates both high likelihood and high severity with a wide blast radius. Model size and vendor market share don't drive impact. A user count of 30 matters far less than what the agent can do on its own.",
   "subtopic": "2.3"
  },
  {
   "question": "Which proposed use case should be assigned the HIGHEST risk tier?",
   "options": [
    "An internal code-completion assistant used by every developer, whose suggestions developers accept or reject in production code",
    "A tool that drafts marketing copy, which an editor revises before publication",
    "An AI system that automatically denies health insurance claims without human review",
    "A transcription service for internal meetings"
   ],
   "correct": 2,
   "explanation": "Automatically denying insurance claims affects people's health and finances with no human check, which means high human impact and full autonomy. The other three are internal or human-reviewed, so errors are caught before they cause harm.",
   "subtopic": "2.3"
  },
  {
   "question": "Security researchers publish a new jailbreak technique that bypasses safety guardrails in the model family your customer chatbot uses. Your next scheduled risk review is in five months. What should you do FIRST?",
   "options": [
    "Treat the disclosure as a reassessment trigger: use the inventory and AIBOM to find affected systems, then test them against the technique",
    "Wait for the scheduled review, because the vendor will patch the model",
    "Email the vendor to ask whether it is aware of the research",
    "Shut down every AI system in the organization that uses any model from that vendor until the vendor publishes a fix and confirms it is safe"
   ],
   "correct": 0,
   "explanation": "Vulnerability disclosures are standard reassessment triggers. Finding which systems are exposed and testing them gives the facts needed to decide on mitigation. Waiting leaves a known exposure open. Shutting everything down is disproportionate. Contacting the vendor is reasonable, but it doesn't assess your own exposure.",
   "subtopic": "2.3"
  },
  {
   "question": "Monitoring shows that a loan model's approval rate for applicants in one region has fallen 15% over two months. The model, code and thresholds have not changed. What is the BEST next step?",
   "options": [
    "Retrain the model immediately on the latest data",
    "Lower the approval threshold for that region until approval rates return to their historical baseline, then document the adjustment in the change log",
    "Take no action, because the model has not been modified",
    "Treat it as a behavioral drift trigger: investigate changes in the input data and possible disparate impact, and reassess the risk"
   ],
   "correct": 3,
   "explanation": "Behavioral drift without a code change is exactly why reassessment triggers exist. Finding the cause, whether a shift in data or a fairness issue, has to come before any fix. Ignoring it risks harm. Retraining blindly may build in the problem. A manual regional threshold change is an undocumented fix that could create new fairness or compliance issues.",
   "subtopic": "2.3"
  },
  {
   "question": "The CISO must present the organization's top AI risks to the executive committee to secure budget. Which presentation format is MOST effective?",
   "options": [
    "Scenario-based estimates of likely loss ranges in financial and operational terms, tied to risk appetite",
    "A list of CVEs found in the ML pipeline's dependencies",
    "A heat map showing how many MITRE ATLAS techniques apply to each AI system, ranked from most exposed to least exposed",
    "The F1 scores and confusion matrices for each model"
   ],
   "correct": 0,
   "explanation": "Executives decide based on business impact compared with risk appetite, so quantified scenarios support funding decisions. Model metrics, technique counts and CVE lists are useful technical inputs, but they don't express risk in terms the executive committee can act on.",
   "subtopic": "2.3"
  },
  {
   "question": "Why should an organization map the risks in its AI risk register to MITRE ATLAS techniques?",
   "options": [
    "To replace the organization's own likelihood and impact scoring",
    "Because ATLAS gives each technique a financial loss value",
    "To check coverage against known adversary behaviors and link each risk to relevant mitigations and tests",
    "Because mapping risks to ATLAS techniques is required evidence for the EU AI Act conformity assessment of high-risk systems"
   ],
   "correct": 2,
   "explanation": "ATLAS catalogs real adversary tactics and techniques against AI, which helps find gaps and plan red-team tests and mitigations. It is not a legal requirement, it doesn't replace the organization's own risk scoring, and it doesn't assign loss values.",
   "subtopic": "2.3"
  },
  {
   "question": "A customer-service chatbot has been tested and mitigated, but it still sometimes gives incorrect answers about refund policy. The residual risk is rated above the organization's documented risk appetite. The product manager wants to sign a risk acceptance so the launch date holds. What is the BEST course of action?",
   "options": [
    "Let the product manager accept the risk, because they own the product",
    "Transfer the risk by adding a clear disclaimer to every chatbot response stating that answers may be inaccurate and that customers should confirm refund terms with a human agent",
    "Launch and plan to review the risk after the first month of operation",
    "Escalate to the authority defined for above-appetite risk, or apply further mitigation, such as grounding refund answers in policy text, before launch"
   ],
   "correct": 3,
   "explanation": "Risk above appetite can't be accepted at the product-manager level. It needs escalation to whoever holds that authority, or further treatment to bring it within appetite. Launching first ignores the governance process. A disclaimer doesn't transfer the risk, and customers may still have consumer protection rights.",
   "subtopic": "2.3"
  },
  {
   "question": "A government agency is asked to use AI to make final decisions on welfare eligibility. The assessment concludes that errors would cause severe, hard-to-reverse harm, and no available control brings the risk within tolerance. Which risk treatment is MOST appropriate?",
   "options": [
    "Mitigate the risk by showing a confidence score with each eligibility decision and letting applicants appeal any decision with a low score",
    "Avoid the risk by not automating the final decision, while possibly using AI only to assist human caseworkers",
    "Accept the risk because the agency has a legal mandate to act efficiently",
    "Transfer the risk by purchasing liability insurance"
   ],
   "correct": 1,
   "explanation": "When no control brings the risk within tolerance, avoiding that activity is the right treatment, and a lower-impact assistive design may still be acceptable. Accepting a risk known to be intolerable is improper. Insurance doesn't remedy harm to citizens. A confidence score is a weak mitigation that doesn't address severity.",
   "subtopic": "2.3"
  },
  {
   "question": "Which control MOST directly reduces the blast radius of an autonomous AI agent with access to company systems?",
   "options": [
    "Switching to a more accurate underlying model that has been red-teamed and fine-tuned to refuse unsafe actions",
    "Narrowly scoped, short-lived credentials with per-action transaction limits",
    "Documenting the agent's risks in the risk register",
    "Buying cyber insurance that covers losses caused by the agent"
   ],
   "correct": 1,
   "explanation": "Least privilege and transaction caps limit how much damage a compromised or mistaken agent can do. Insurance transfers financial loss but doesn't limit reach. A more accurate model mainly lowers likelihood, not reach. Documentation records the risk without changing it.",
   "subtopic": "2.3"
  },
  {
   "question": "Under the EU AI Act, which deployer must carry out a fundamental rights impact assessment before putting a high-risk AI system into use?",
   "options": [
    "A manufacturer using AI to predict maintenance needs for its own machinery",
    "An online retailer using a product recommendation engine",
    "A public university's IT department giving its in-house developers an AI coding assistant",
    "A bank using an AI system to assess the creditworthiness of individual customers"
   ],
   "correct": 3,
   "explanation": "Article 27 requires a fundamental rights impact assessment from public bodies, private entities providing public services, and deployers of certain Annex III systems, including credit scoring of natural persons and life and health insurance pricing. Predictive maintenance, product recommendations and coding assistants are not in those categories.",
   "subtopic": "2.3"
  },
  {
   "question": "A hospital's compliance team finds that several clinicians have been pasting patient notes into a free consumer AI chatbot to draft discharge summaries. There is no business associate agreement with the chatbot provider, and its terms allow user content to be used for model improvement. What should the hospital do FIRST?",
   "options": [
    "Ask the chatbot provider to delete the conversations and confirm in writing, then consider the matter closed because the data is no longer held outside the hospital",
    "Permanently block all AI websites across the hospital network",
    "Stop the practice, assess the exposure as a potential HIPAA breach under the breach notification process, and direct clinicians to an approved tool covered by a BAA",
    "Assign HIPAA refresher training to the clinicians and take no further action"
   ],
   "correct": 2,
   "explanation": "Unauthorized disclosure of PHI to a vendor with no BAA triggers a breach risk assessment, and possibly notification, while the practice must stop and clinicians need a compliant alternative. Asking for deletion doesn't resolve the notification obligations. Training alone ignores the exposure that already happened. A permanent blanket block drives the practice underground.",
   "subtopic": "2.4"
  },
  {
   "question": "An engineering firm builds one shared RAG vector store for its internal assistant. It indexes EU customer support tickets, technical documents controlled under the US EAR for a defense contract, and public marketing materials. Every employee worldwide can query the assistant. What is the MOST significant problem with this design?",
   "options": [
    "Regulated data has contaminated a shared asset, so export-control and data-protection obligations now extend to the whole index and to every user who can query it",
    "The assistant will need more GPU capacity to serve global users",
    "Vector stores cannot hold more than one type of document",
    "Mixing marketing materials with technical documents will reduce the relevance of retrieval results and increase hallucinated answers for engineers who query the assistant worldwide"
   ],
   "correct": 0,
   "explanation": "Mixing data from different regulatory scopes in one index lets foreign persons potentially reach EAR-controlled data and spreads GDPR obligations across the whole asset. The fix is to separate indexes by regulatory scope and enforce access control. Vector stores can hold any mix of documents. Retrieval quality and capacity are minor compared with the compliance exposure.",
   "subtopic": "2.4"
  },
  {
   "question": "An engineering team argues that the embeddings stored for customer records are anonymous 'just numbers' and fall outside privacy requirements. Which response is MOST appropriate?",
   "options": [
    "Embeddings can often be inverted or linked back to individuals, so treat them as personal data unless anonymization is demonstrated",
    "Disagree only if the embeddings are larger than 1,024 dimensions",
    "Agree, as long as the embedding model and vector database are hosted on-premises and the original source records are encrypted at rest",
    "Agree, because vectors cannot be read by humans"
   ],
   "correct": 0,
   "explanation": "Embedding inversion and linkage attacks can recover or re-identify information, and under the GDPR anonymity requires showing that re-identification is not reasonably likely. Being unreadable to humans and being hosted on-premises don't make data anonymous. The number of dimensions is irrelevant.",
   "subtopic": "2.4"
  },
  {
   "question": "Which retention approach for prompt and response logs from a customer-facing generative AI application is BEST?",
   "options": [
    "Retention periods set by purpose and legal requirements, with sensitive fields minimized or redacted and logs deleted on schedule",
    "Delete every prompt and response log immediately after each session ends, which is the strongest way to meet the GDPR storage limitation principle",
    "Keep all logs forever in case they are useful for future training",
    "Follow whatever the model vendor's default retention setting is"
   ],
   "correct": 0,
   "explanation": "Retention should balance storage limitation against needs such as incident investigation and legal duties to keep logs; for example, AI Act deployers must keep high-risk system logs for at least six months. Indefinite retention breaches minimization. Immediate deletion destroys evidence and may break logging duties. Vendor defaults may not match the organization's obligations.",
   "subtopic": "2.4"
  },
  {
   "question": "A telecom company collected customer call recordings with notice that they were 'used for quality assurance.' It now wants to use them to train a commercial voice-cloning model. What is the PRIMARY issue?",
   "options": [
    "There is no issue, because the company already holds the recordings lawfully and model training is an internal use that improves the company's own services",
    "The only issue is the storage cost of the recordings",
    "The recordings must be converted to text before they can be used",
    "This is a new purpose, so the company must assess its compatibility with the original purpose and probably needs a new lawful basis and updated notice"
   ],
   "correct": 3,
   "explanation": "Purpose limitation stops personal data collected for one purpose from simply being reused for an unrelated one. Voice data used for cloning is high-risk and may even be biometric. Lawfully holding the data doesn't make every new use lawful. Storage cost and file format don't address the legal problem.",
   "subtopic": "2.4"
  },
  {
   "question": "Which indicator BEST suggests that an organization is building a risk-aware AI culture?",
   "options": [
    "Rising voluntary reports of AI near-misses and mistakes, with fewer of them becoming serious incidents",
    "Higher average scores on the end-of-course quiz",
    "Fewer AI incidents reported overall in the first quarter after training, compared with the same quarter of the previous year",
    "100% completion of the annual AI awareness module"
   ],
   "correct": 0,
   "explanation": "A culture where people report without fear of blame shows up as more early reporting and fewer serious outcomes. Completion and quiz scores measure participation and short-term recall. A sudden drop in reports can mean under-reporting rather than lower risk.",
   "subtopic": "2.7"
  },
  {
   "question": "Developers report that an AI coding assistant sometimes produces long passages identical to code under restrictive open-source licenses. Which control BEST reduces the organization's IP exposure?",
   "options": [
    "Rely on the fact that purely AI-generated code generally cannot be protected by copyright, so the organization cannot infringe a license by using it in its products",
    "Turn on the assistant's filter for suggestions that match public code, scan outputs for license matches, and secure IP indemnity from the vendor",
    "Ban developers from using any open-source software",
    "Ask developers to rename variables in AI-generated code"
   ],
   "correct": 1,
   "explanation": "Filtering for matches, scanning licenses and obtaining contractual indemnity address regurgitation risk directly. Banning open source is disproportionate and impractical. Renaming variables doesn't cure a license breach in copied code. Whether AI outputs can themselves be copyrighted is a separate question from infringing someone else's code.",
   "subtopic": "2.4"
  },
  {
   "question": "A retailer's support chatbot asks customers to type full card numbers so it can look up orders, and the prompts are sent to a third-party LLM. What is the BEST corrective action?",
   "options": [
    "Encrypt the chatbot's conversation database at rest with customer-managed keys and restrict which administrators can decrypt the stored card numbers",
    "Add a notice that card data is handled securely",
    "Stop collecting primary account numbers (PANs) in the chat, or tokenize or mask them before they reach the model or its logs, to reduce PCI DSS scope",
    "Ask the LLM vendor for its privacy policy"
   ],
   "correct": 2,
   "explanation": "Keeping cardholder data away from the model and its logs removes them from PCI DSS scope and cuts exposure. Notices don't reduce risk. Encryption at rest doesn't stop PANs from flowing to a third party and into logs. A privacy policy is not a PCI control.",
   "subtopic": "2.4"
  },
  {
   "question": "Your support chatbot uses a vendor's hosted model through an API. Without notice, the vendor updated the model, and the bot began giving users unsafe advice that your earlier tests had blocked. The contract says nothing about model changes. Which long-term action BEST prevents this from happening again?",
   "options": [
    "Switch to a different vendor right away",
    "Negotiate contract terms requiring advance notice of material model changes and the option to pin versions, and run regression safety tests before adopting new versions",
    "Add a disclaimer that responses may change over time",
    "Increase manual spot checks of chatbot conversations from monthly to daily, so that unsafe responses after any future vendor update are caught within 24 hours"
   ],
   "correct": 1,
   "explanation": "The root cause is that the vendor can change the model without notice. Contractual notification rights, version pinning and pre-adoption regression testing fix it. Switching vendors without changing contract terms repeats the problem. A disclaimer doesn't prevent harm. Spot checks find problems after users have already been affected.",
   "subtopic": "2.5"
  },
  {
   "question": "An organization uses more than 200 AI-enabled vendors, and its third-party risk team can't perform deep assessments on all of them. What is the BEST approach?",
   "options": [
    "Assess only the vendors with the largest contract value",
    "Accept vendors' own security attestations without review",
    "Tier vendors by the risk of the use case and the sensitivity of the data involved, and scale the depth of due diligence to each tier",
    "Send the same comprehensive 300-question AI security questionnaire to every vendor so that all vendors are assessed consistently and fairly"
   ],
   "correct": 2,
   "explanation": "Risk-based tiering puts deep diligence where the potential impact is highest. A uniform questionnaire wastes effort and buries real risks. Contract value doesn't track AI risk, since a free tool may process sensitive data. Accepting attestations without review gives no assurance.",
   "subtopic": "2.5"
  },
  {
   "question": "A popular open-weights model is found to contain a backdoor in one specific release. Several of your teams may have used it in fine-tuned derivatives. Which artifact lets you identify affected systems MOST quickly and precisely?",
   "options": [
    "The AI use-case inventory, which lists every AI system with its business owner, purpose, data categories and risk tier",
    "The vendors' SOC 2 reports",
    "A traditional SBOM that lists software libraries",
    "An AIBOM that records each system's base model, version and hash, and its derived fine-tunes"
   ],
   "correct": 3,
   "explanation": "An AIBOM tracks AI components at the version and hash level, including how models were derived, so a vulnerable release can be traced quickly. SBOMs list software packages, not models. A use-case inventory often lacks version-level component detail. SOC 2 reports don't cover open-weights models you pulled yourself.",
   "subtopic": "2.5"
  },
  {
   "question": "A company builds a customer chatbot on a cloud provider's model API, using RAG over its own document store. An attacker plants instructions in a shared document, and the chatbot leaks another customer's records. The company argues that the model provider is responsible. Under a typical shared responsibility model, which assessment is MOST accurate?",
   "options": [
    "The cloud provider's infrastructure team is responsible, because the data was stored in its cloud",
    "The responsibility is split equally by default, regardless of what the contract says",
    "The model provider is fully responsible, because its model followed the injected instructions, and resisting prompt injection is part of the base model safety it is contracted to provide",
    "The company is responsible, because application design, grounding data, access control at retrieval and output handling are the customer's responsibilities in this model"
   ],
   "correct": 3,
   "explanation": "With a model API, the provider secures the model service and infrastructure. The customer owns its application architecture, its retrieval permissions and its data. Base model behavior helps the attacker, but preventing cross-customer leakage at retrieval is the application owner's job. Responsibility is not split equally by default, and storage location doesn't shift application-layer responsibility.",
   "subtopic": "2.5"
  },
  {
   "question": "Before releasing the decryption key for proprietary model weights to a GPU node in a third-party cloud, what should the key management service verify?",
   "options": [
    "That the cloud provider holds current ISO/IEC 27001 and SOC 2 Type II reports covering the GPU region where the node runs",
    "Remote attestation evidence showing that the node is a genuine TEE running the expected, measured software",
    "That the node's IP address is on the allowlist",
    "That the node has passed a vulnerability scan in the last 30 days"
   ],
   "correct": 1,
   "explanation": "Attestation proves cryptographically that the hardware is a real TEE and that the code loaded is what you expect, so keys are released only into a protected environment. IP allowlists, scan results and certifications offer some assurance, but they don't prove what is running in memory right now.",
   "subtopic": "2.5"
  },
  {
   "question": "An organization runs inference inside attested confidential-computing enclaves so the cloud operator can't see prompts. Which risk REMAINS largely unaddressed by this control?",
   "options": [
    "An attacker tampering with the inference code or model server binary before it is loaded into the enclave",
    "Prompt injection that causes the model to reveal sensitive data to the user",
    "The cloud operator taking memory snapshots of the running workload",
    "A malicious hypervisor administrator reading the memory of the inference process"
   ],
   "correct": 1,
   "explanation": "TEEs protect data in use from the infrastructure layer, and attestation detects tampered code, but they don't change how the model behaves toward its own users. Hypervisor access, memory snapshots and tampering before load are exactly the threats TEEs and attestation are designed to counter.",
   "subtopic": "2.5"
  },
  {
   "question": "An AI vendor contract requires the vendor to notify the customer of security incidents 'promptly.' After a breach of the vendor's prompt-logging system, notice arrives five weeks later. Which contract improvement is BEST for future agreements?",
   "options": [
    "A defined notification window in hours, the minimum content of the notice, a duty to cooperate, and coverage of the vendor's sub-processors",
    "A clause requiring the vendor to apologize in writing",
    "Removing the notification clause and relying on public breach disclosures",
    "A much larger financial penalty for late notification, while keeping the 'promptly' wording so that the vendor keeps the flexibility to investigate first"
   ],
   "correct": 0,
   "explanation": "'Promptly' can't be enforced, so specific timeframes, required content and sub-processor coverage make the notification right workable and meet your own regulatory deadlines. A penalty attached to a vague term is still hard to enforce. An apology adds nothing. Public disclosures may never happen or may come too late.",
   "subtopic": "2.5"
  },
  {
   "question": "A bank requires a human underwriter to approve every AI loan recommendation. An audit finds that underwriters approve 99.6% of recommendations, with a median review time of 20 seconds, and almost never open the supporting documents. Leadership asks whether the control works. What is the BEST response?",
   "options": [
    "This suggests automation bias. Monitor override rates, give reviewers the reasons behind each recommendation and enough time, and audit samples of decisions to test review quality",
    "Require a second underwriter to independently approve every loan recommendation, doubling human review so that rubber-stamping by either reviewer is caught by the other",
    "Remove the human reviewers, since they add nothing, and move to full automation",
    "The control works, because a human approves every decision"
   ],
   "correct": 0,
   "explanation": "A very high approval rate combined with very short reviews suggests rubber-stamping, so the human-in-the-loop control is not working in practice. Better information, realistic workloads and quality monitoring are needed. Formal approval alone doesn't make oversight meaningful. Removing humans eliminates oversight for high-impact decisions. Doubling reviewers multiplies the same weakness.",
   "subtopic": "2.6"
  },
  {
   "question": "At 2 a.m., an autonomous AI agent begins sending incorrect cancellation notices to customers. The on-call engineer can disable it but hesitates, because policy says only the monthly AI governance committee may approve changes to AI systems. Hundreds of notices go out before morning. What is the BEST governance correction?",
   "options": [
    "Remove the on-call engineer's technical ability to disable AI systems",
    "Pre-delegate authority to operations staff to pause or roll back AI systems immediately when defined conditions occur, with review after the event",
    "Add a disclaimer to all automated customer notices",
    "Require the AI governance committee to meet weekly instead of monthly, and add an emergency email vote so committee members can approve urgent changes to AI systems"
   ],
   "correct": 1,
   "explanation": "Intervention authority has to be usable when it's needed: pre-delegated stop rights with review after the event balance speed and control. Weekly meetings still can't respond at 2 a.m. Removing the ability to disable the agent makes things worse. A disclaimer doesn't stop the harm.",
   "subtopic": "2.6"
  },
  {
   "question": "Who should give final sign-off to deploy a high-risk AI system into production?",
   "options": [
    "The accountable business owner, once the required security, privacy and ethics reviews in the authority matrix are complete",
    "The security team, once penetration testing and AI red-teaming are complete and all high-severity findings have been fixed",
    "The lead developer, because they understand the system best",
    "The model vendor, because it certifies the base model"
   ],
   "correct": 0,
   "explanation": "Deployment sign-off belongs to the accountable owner, based on evidence from the required specialist reviews. Developers and security teams provide input but are not accountable for the business risk. A vendor cannot authorize the use of the system in your organization.",
   "subtopic": "2.6"
  },
  {
   "question": "An anonymous survey shows that 60% of employees use personal accounts on public AI chatbots for work, sometimes with customer data. The CISO proposes blocking every AI domain at the proxy immediately. What is the BEST approach?",
   "options": [
    "Allow personal accounts, but ask employees not to enter customer data",
    "Wait until a full AI governance framework is written before acting",
    "Provide a sanctioned enterprise AI tool with data protections, publish clear acceptable-use rules and a fast intake process, and apply DLP to high-risk data flows",
    "Block all AI domains at the proxy immediately and discipline employees who try to get around the block, so that the exposure of customer data stops today and does not recur"
   ],
   "correct": 2,
   "explanation": "Demand clearly exists. Offering a safe, sanctioned path while controlling sensitive data flows reduces risk without pushing use underground. A blanket block with discipline usually moves usage to personal devices. A request with no technical control is weak. Waiting leaves customer data exposed in the meantime.",
   "subtopic": "2.6"
  },
  {
   "question": "A long-approved SaaS collaboration platform enables a new generative AI summarization feature by default. The feature sends document content to a sub-processor's model. How should governance handle this?",
   "options": [
    "Leave it to each user to decide whether to use the feature",
    "Treat it as a new AI use case: run it through intake and risk review, update the inventory, and disable it until it is approved",
    "Wait for the platform's next annual vendor review",
    "Allow it, because the platform and its vendor already passed security review and the sub-processor is covered by the existing data processing agreement"
   ],
   "correct": 1,
   "explanation": "A new AI capability with a new data flow to a sub-processor changes the risk profile, so it needs review. The earlier approval didn't cover this processing. Leaving it to users is ungoverned shadow AI. Waiting a year leaves data exposed in the meantime.",
   "subtopic": "2.6"
  },
  {
   "question": "Eight months after an automated insurance pricing decision, a customer formally disputes it. Which governance artifact BEST lets the organization reconstruct and justify that specific decision?",
   "options": [
    "The Statement of Applicability for the AI management system",
    "The model card for the pricing model, describing its intended use, evaluation results and known limitations at the time of the decision",
    "A decision log recording the inputs, the model version, the output and any human action for that decision",
    "The datasheet for the training dataset"
   ],
   "correct": 2,
   "explanation": "Decision logs capture what happened in each individual case, so a decision can be traced and contested. Model cards and datasheets describe the model and data in general. The SoA covers control applicability at the management-system level.",
   "subtopic": "2.6"
  },
  {
   "question": "Which content belongs in a model card?",
   "options": [
    "A per-prediction record of the decisions the model made in production, with the inputs, outputs and model version used for each",
    "Intended uses and out-of-scope uses, evaluation results broken down by relevant groups, and known limitations",
    "The list of active policy exceptions for the model",
    "The service-level terms agreed with the model vendor"
   ],
   "correct": 1,
   "explanation": "Model cards document a model's purpose, its performance across groups and conditions, and its limitations. Per-prediction records belong in decision logs, SLAs in contracts, and exceptions in exception records.",
   "subtopic": "2.6"
  },
  {
   "question": "A marketing team in the EU uses generative AI to create a realistic video of a real, consenting celebrity endorsing a product that the celebrity never actually filmed. The campaign will run on social media. Under the EU AI Act's transparency rules, what is required?",
   "options": [
    "Embed C2PA Content Credentials in the video file, which on its own satisfies the disclosure duty because the provenance information is machine-readable",
    "Only register the video with the national market surveillance authority",
    "Disclose clearly that the video is artificially generated or manipulated; the celebrity's consent does not remove the deepfake disclosure duty",
    "Nothing, because the celebrity consented to the use of their likeness"
   ],
   "correct": 2,
   "explanation": "Article 50 requires deployers to disclose deepfake image, audio or video content. Consent addresses personality rights, not transparency to viewers. Machine-readable marking is a provider duty and doesn't replace the deployer's disclosure. No registration of individual pieces of content exists.",
   "subtopic": "2.6"
  },
  {
   "question": "Why should an organization combine C2PA Content Credentials metadata with invisible watermarking when labeling AI-generated images?",
   "options": [
    "Using both methods together is the recognized way to satisfy deepfake disclosure duties, so no visible label is needed on the published image",
    "C2PA metadata is only valid if a watermark is also present",
    "Metadata is easily stripped by re-encoding or screenshots, so a watermark gives a second, more persistent signal, though neither method is foolproof",
    "Watermarking encrypts the image so only authorized viewers can see it"
   ],
   "correct": 2,
   "explanation": "Layering provenance methods adds resilience, because metadata is fragile and watermarks are more robust but can still be degraded. C2PA doesn't depend on watermarks. Watermarking doesn't encrypt anything. Technical marking doesn't replace the deepfake disclosures required where they apply.",
   "subtopic": "2.6"
  },
  {
   "question": "A New York City employer uses an automated employment decision tool to screen candidates. Under NYC Local Law 144, what must happen before the employer uses it?",
   "options": [
    "The vendor must file the model's source code with the city",
    "The employer's AI management system covering the tool must be certified against ISO/IEC 42001 by an accredited body before any candidates are screened",
    "An independent auditor must complete a bias audit no more than one year before use, a summary of the results must be published, and candidates must be notified",
    "The employer's internal data science team must certify the tool as unbiased"
   ],
   "correct": 2,
   "explanation": "Local Law 144 requires an independent bias audit within the year before use, public posting of the audit summary, and notice to candidates. Internal self-certification lacks independence. ISO/IEC 42001 certification and filing source code are not requirements of the law.",
   "subtopic": "2.6"
  },
  {
   "question": "A security operations center has given analysts an AI triage assistant. In two recent incidents, analysts closed real intrusions because the assistant labeled them benign, and they didn't check the evidence. Management wants to prevent this from happening again. What should it do FIRST?",
   "options": [
    "Assess the analysts' ability to validate AI triage output against the competencies the role requires, then target training at the gaps found",
    "Enroll all analysts in a general introduction to machine learning course",
    "Add a mandatory banner to every AI triage verdict reminding analysts that the assistant can be wrong and that they remain responsible for closing alerts",
    "Remove the AI assistant from the SOC permanently"
   ],
   "correct": 0,
   "explanation": "A skills assessment against defined competencies, such as validating AI output and recognizing automation bias, shows the actual gap so that training can address it. Generic ML courses don't target the failure. Removing the tool discards its value without fixing the skill gap. A banner is weak and quickly ignored.",
   "subtopic": "2.7"
  },
  {
   "question": "Which bias mitigation technique is applied AFTER a model has been trained?",
   "options": [
    "Collecting more data from under-represented groups",
    "Adding a fairness constraint or adversarial debiasing component to the training objective so the model learns group-neutral representations",
    "Reweighting training examples so groups are balanced",
    "Adjusting decision thresholds separately for each group to equalize error rates"
   ],
   "correct": 3,
   "explanation": "Adjusting thresholds changes how outputs are turned into decisions, so it happens after training. Reweighting and collecting more data are pre-processing steps. A fairness constraint in the objective is an in-processing technique.",
   "subtopic": "2.2"
  },
  {
   "question": "In US fair use analysis of AI training on copyrighted works, which factor considers whether the AI's outputs could replace the original works in their market?",
   "options": [
    "The nature of the copyrighted work",
    "The effect of the use on the potential market for, or value of, the copyrighted work",
    "The amount and substantiality of the portion used",
    "The purpose and character of the use, including whether it is commercial and whether it is transformative"
   ],
   "correct": 1,
   "explanation": "The fourth factor, effect on the market, looks at market substitution and harm. The first factor asks whether the use is transformative or commercial. The second considers whether the work is creative or factual. The third looks at how much was used. All four are weighed together.",
   "subtopic": "2.4"
  },
  {
   "question": "After a voice-cloning fraud attempt that impersonated the CFO, the finance team completes training on verifying payment requests. Which method BEST measures whether the training worked?",
   "options": [
    "A written test on the history of deepfake technology",
    "A post-training survey asking finance staff how confident they now feel about spotting deepfake voices and what they would do if such a call came in",
    "Unannounced simulated deepfake call or voice-message tests that measure whether staff follow the out-of-band verification procedure",
    "The percentage of finance staff who completed the training module"
   ],
   "correct": 2,
   "explanation": "Realistic simulations measure the behavior that matters: following the verification procedure under pressure. Self-reported confidence is unreliable. Completion rates measure attendance. Knowledge of deepfake history doesn't predict whether staff will follow the procedure.",
   "subtopic": "2.7"
  }
 ],
 "scenarios": [
  {
   "scenario": "An internal audit finds three AI tools running under exceptions that have expired. The teams involved reply by email that the matter is resolved, and the audit is closed. Six months later, the next audit finds the same three tools running with the same expired exceptions.",
   "question": "What was MOST clearly missing from how the first audit's findings were handled?",
   "options": [
    "A larger audit team with more technical knowledge of AI",
    "A named owner, a due date and a check that the fix worked",
    "A stricter penalty for teams that use unapproved tools",
    "A certificate from an external auditor"
   ],
   "explanation": "A finding is closed when someone checks that the fix works, not when a team says it is done. An owner and a due date make that check possible. More auditors would find the same issue again. Penalties do not show whether a fix is in place. An external certificate does not replace follow-up on internal findings.",
   "domains": [
    "domain2"
   ],
   "correct": 1
  },
  {
   "scenario": "An organization adopting the NIST AI RMF has approved its AI policies, defined its risk tolerance and assigned accountability for AI risk. It now needs to work out, for a new claims-triage model, the intended purpose, the people affected, the legal context, and the potential benefits and harms.",
   "question": "Which NIST AI RMF function covers this work?",
   "options": [
    "MAP",
    "MANAGE",
    "GOVERN",
    "MEASURE"
   ],
   "explanation": "MAP establishes the context for a specific AI system: intended purpose, stakeholders, applicable laws and norms, and the potential impacts. It is the starting point for each system once GOVERN is in place. MEASURE assesses and tracks the risks that MAP identifies. MANAGE prioritizes and treats them. GOVERN is the cross-cutting function the organization has already set up.",
   "domains": [
    "domain2"
   ],
   "correct": 0
  },
  {
   "scenario": "An AI governance board is debating when to apply compliance checks to new AI deployments. Product leaders want teams to ship and then complete risk reviews within 60 days, arguing that pre-release gates slow innovation.",
   "question": "What is the BEST approach?",
   "options": [
    "Allow post-deployment reviews within 60 days for all systems, with a rollback plan if a review finds problems, so teams can move faster",
    "Let each product team decide its own review timing",
    "Apply gates only after an incident shows they are needed",
    "Put risk-proportionate governance checks into the release workflow as blocking gates, with a lighter path for low-risk use cases"
   ],
   "explanation": "Blocking gates stop harmful or non-compliant systems before they reach users. Scaling the gates to risk answers the concern about speed. Reviewing after deployment exposes users and the organization to harm that could have been prevented. Waiting for an incident is reactive. Leaving timing to each team creates inconsistent, ungoverned practice.",
   "domains": [
    "domain2"
   ],
   "correct": 3
  },
  {
   "scenario": "An ISO/IEC 42001 certification auditor asks to see how the organization defined its AI risk criteria, assessed AI risks, and chose risk treatments and the related Annex A controls.",
   "question": "Which part of the standard is the auditor PRIMARILY examining?",
   "options": [
    "Clause 9, Performance evaluation: monitoring, measurement, analysis, evaluation, internal audit and management review",
    "Clause 7, Support: resources, competence and awareness",
    "Clause 6, Planning: actions to address risks, including AI risk assessment and treatment",
    "Clause 5, Leadership: top management commitment and the AI policy"
   ],
   "explanation": "Clause 6 requires the organization to define its AI risk assessment and treatment processes, select controls (including those in Annex A), and produce the Statement of Applicability. Clause 8 then covers carrying out those assessments during operation. Clause 5 covers leadership commitment and policy. Clause 9 covers monitoring and audit. Clause 7 covers resources and competence.",
   "domains": [
    "domain2"
   ],
   "correct": 2
  },
  {
   "scenario": "A hospital in the EU plans to deploy an AI system that helps radiologists detect possible tumors on CT scans. Under EU medical device rules, the software is a medical device that requires third-party conformity assessment.",
   "question": "How is the system treated under the EU AI Act, and what does that mean in practice?",
   "options": [
    "High-risk via Annex I, as a regulated product needing third-party conformity assessment; requirements include risk management, logging and human oversight",
    "Limited risk, so only a notice to patients that AI is used is required",
    "Minimal risk, because a qualified radiologist reviews every output and makes the final diagnosis, so the system is treated only as a decision-support tool",
    "Prohibited, because AI may not be used in medical diagnosis"
   ],
   "explanation": "AI that is a safety component of, or itself, a product covered by Annex I legislation such as the medical device regulations, and that requires third-party conformity assessment, is high-risk. A human making the final call doesn't lower the classification; human oversight is one of the requirements. Transparency alone is insufficient, and medical AI is not prohibited.",
   "domains": [
    "domain2",
    "domain6"
   ],
   "correct": 0
  },
  {
   "scenario": "During an AI governance rollout, a survey reveals 30 AI tools in use that appear in no central record. Leadership wants a mechanism to track all AI systems, resourced according to risk priorities, so it can set oversight properly.",
   "question": "Under the NIST AI RMF, which function contains the subcategory for inventorying AI systems?",
   "options": [
    "MANAGE",
    "GOVERN",
    "MEASURE",
    "MAP"
   ],
   "explanation": "GOVERN 1.6 calls for mechanisms to inventory AI systems, resourced according to organizational risk priorities. It is a governance foundation that the other functions rely on. MAP sets the context for each system once it is known. MEASURE assesses risks and MANAGE treats them.",
   "domains": [
    "domain2"
   ],
   "correct": 1
  }
 ],
 "flashcards": [
  {
   "front": "What are the 4 NIST AI RMF functions?",
   "back": "GOVERN (cross-cutting: culture, policy, accountability, AI inventory), MAP (context and impacts), MEASURE (test, assess, track), MANAGE (prioritize, treat, monitor, deactivate). The AI RMF is voluntary and not specific to any sector."
  },
  {
   "front": "NIST AI RMF: 7 trustworthiness characteristics",
   "back": "Valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair with harmful bias managed."
  },
  {
   "front": "Which NIST AI RMF function holds the AI system inventory?",
   "back": "GOVERN (subcategory GOVERN 1.6: mechanisms to inventory AI systems, resourced according to risk priorities)."
  },
  {
   "front": "What is ISO/IEC 42001:2023?",
   "back": "A certifiable AI management system (AIMS) standard. Clauses 4–10 follow Plan-Do-Check-Act. Annex A has 38 reference controls in nine areas (A.2–A.10), and the Statement of Applicability records which apply. Related: ISO/IEC 23894 (risk guidance), 42005 (impact assessment), 42006 (certification bodies)."
  },
  {
   "front": "EU AI Act risk tiers",
   "back": "Prohibited (Art. 5), high-risk (Art. 6, Annexes I and III), transparency obligations (Art. 50), and minimal risk. GPAI models have their own rules, with extra duties when they carry systemic risk."
  },
  {
   "front": "EU AI Act Art. 5 prohibited practices (main ones)",
   "back": "Harmful manipulation; exploiting vulnerabilities; social scoring (public OR private actors); predicting crime from profiling alone; untargeted facial-image scraping; emotion recognition at work or school (except medical or safety); biometric categorisation inferring sensitive traits; real-time remote biometric ID in public spaces for law enforcement (narrow exceptions). The Digital Omnibus adds bans on AI-generated non-consensual intimate imagery and CSAM."
  },
  {
   "front": "EU AI Act Annex III high-risk areas",
   "back": "Biometrics, critical infrastructure, education, employment, access to essential services (e.g. credit scoring, life and health insurance pricing), law enforcement, migration and border control, and justice and democratic processes. Annex I covers AI in regulated products such as medical devices."
  },
  {
   "front": "EU AI Act timeline (as amended by Reg. (EU) 2026/1744)",
   "back": "Prohibitions and AI literacy: Feb 2025. GPAI obligations: Aug 2025. Art. 50 transparency: Aug 2026. Annex III high-risk: Dec 2027. Annex I high-risk: Aug 2028. Test the concepts; exact dates are less important."
  },
  {
   "front": "GPAI with systemic risk: extra obligations",
   "back": "Presumed above 10^25 FLOPs of training compute. Extra duties: model evaluation including adversarial testing, assessing and mitigating systemic risks, serious incident reporting, and cybersecurity. All GPAI providers: technical documentation, a copyright policy, and a training-content summary."
  },
  {
   "front": "EU AI Act maximum fines",
   "back": "Prohibited practices: EUR 35M or 7% of worldwide turnover. Most other obligations: EUR 15M or 3%. Misleading information to authorities: EUR 7.5M or 1%. For large firms the higher amount applies; for SMEs the lower."
  },
  {
   "front": "Provider vs deployer (EU AI Act)",
   "back": "The provider develops the system and places it on the market under its name (conformity assessment, technical documentation). The deployer uses it under its own authority (follow instructions, human oversight, monitoring, logs, and a FRIA where required). Rebranding or substantially modifying a high-risk system makes you its provider (Art. 25)."
  },
  {
   "front": "Key GDPR articles for AI",
   "back": "Art. 5 principles; Art. 6 lawful basis; Art. 7 consent conditions; Art. 9 special categories; Art. 17 erasure; Art. 22 solely automated decisions; Art. 25 data protection by design; Art. 35 DPIA."
  },
  {
   "front": "Policy vs standard vs procedure vs guideline",
   "back": "Policy = high-level intent approved by executives. Standard = mandatory, measurable requirement. Procedure = step-by-step instructions. Guideline = recommendation, not mandatory."
  },
  {
   "front": "CAIO vs AI Ethics Officer vs AI Champions",
   "back": "CAIO: the executive accountable for AI strategy, risk posture and governance. AI Ethics Officer: ethical review and fairness, and needs independence. AI Champions: embedded advocates in business units who spread good practice and surface use cases; they do not own risk."
  },
  {
   "front": "Fairness metrics",
   "back": "Demographic parity = equal positive outcome rates. Equal opportunity = equal true-positive rates. Equalized odds = equal true-positive and false-positive rates. Predictive parity = equal precision. When base rates differ, they generally can't all be satisfied at once."
  },
  {
   "front": "Bias mitigation stages",
   "back": "Before training: reweighting or rebalancing the data. During training: fairness constraints, adversarial debiasing. After training: adjusting thresholds per group. Removing protected attributes doesn't work because of proxies."
  },
  {
   "front": "Transparency vs explainability vs interpretability",
   "back": "Transparency = disclosure about the system (that AI is used, its data, its limits). Explainability = how the system reached this output (SHAP, LIME, counterfactuals). Interpretability = why, and what the output means to the person using it; in machine learning it also often describes a model that is understandable by design, such as a decision tree."
  },
  {
   "front": "Impact assessment dimensions (outline)",
   "back": "Algorithmic risk (who is harmed and how badly), blast radius (how far failure spreads through access and users), and autonomous actions (what the system can do without a human, and whether it can be reversed)."
  },
  {
   "front": "Risk treatments for AI",
   "back": "Avoid (don't automate), mitigate (guardrails, least privilege, HITL), transfer (indemnity or insurance, but accountability stays with you), accept (by an authorized owner, within appetite, documented)."
  },
  {
   "front": "Reassessment triggers",
   "back": "Model or version change (including silent vendor updates), behavioral or data drift, vulnerability or jailbreak disclosures, new data sources or tools, a changed use case or user population, incidents, and regulatory change."
  },
  {
   "front": "Regulatory contamination",
   "back": "Regulated data (PHI, export-controlled, data under GDPR) mixed into a shared model, index or dataset makes the whole asset subject to the strictest obligations. Prevent it by separating data by regulatory scope."
  },
  {
   "front": "AIBOM",
   "back": "Extends the SBOM to models (name, version, hash), datasets, fine-tunes, adapters and external AI services. Formats: CycloneDX ML-BOM (since v1.5) and the SPDX 3.0 AI and Dataset profiles."
  },
  {
   "front": "TEE / confidential computing",
   "back": "Protects data in use in hardware-isolated memory. Remote attestation proves which code is running before keys or data are released. It doesn't fix application flaws such as prompt injection."
  },
  {
   "front": "HITL vs HOTL",
   "back": "HITL: a human approves each decision (high-impact, irreversible). HOTL: the system acts while a human monitors and can intervene (high-volume, reversible). Watch for automation bias: high approval rates combined with very short reviews."
  },
  {
   "front": "Governance artifacts",
   "back": "Model cards and datasheets (purpose, performance by group, limits). Decision logs (inputs, model version, output, human action per decision). Exception records (deviation, risk, compensating controls, approver, expiry date)."
  },
  {
   "front": "Shadow AI: detect and manage",
   "back": "Detect: proxy, DNS and CASB logs, SaaS discovery, expense reviews, surveys. Manage: sanctioned alternatives, fast intake, amnesty, DLP. Treat new AI features in existing SaaS as new use cases. Blanket bans push usage underground."
  },
  {
   "front": "AI training effectiveness metrics",
   "back": "Measure behavior and outcomes, not activity: DLP hits on prompts, deepfake simulation results, the shift from shadow AI to sanctioned tools, near-miss reporting, and the quality of reviewer overrides. Completion rates measure activity, not effect."
  }
 ],
 "glossary": [
  {
   "term": "AI Management System (AIMS)",
   "definition": "The policies, processes and controls an organization uses to govern AI responsibly. ISO/IEC 42001:2023 sets the certifiable requirements."
  },
  {
   "term": "Statement of Applicability (SoA)",
   "definition": "An ISO management-system document that lists each Annex A control, states whether it is applied, and justifies any exclusions."
  },
  {
   "term": "EU AI Act",
   "definition": "Regulation (EU) 2024/1689, amended by Regulation (EU) 2026/1744. Binding, risk-based EU law with prohibited, high-risk, transparency and minimal tiers, plus separate rules for general-purpose AI models."
  },
  {
   "term": "GPAI model with systemic risk",
   "definition": "A general-purpose AI model with high-impact capabilities, presumed when training compute exceeds 10^25 FLOPs. It carries extra duties such as adversarial testing and serious incident reporting."
  },
  {
   "term": "Fundamental Rights Impact Assessment (FRIA)",
   "definition": "An EU AI Act Article 27 assessment that certain deployers of high-risk systems (public bodies, public-service providers, and credit-scoring and life or health insurance deployers) must complete before use."
  },
  {
   "term": "NIST AI RMF",
   "definition": "NIST's voluntary AI Risk Management Framework 1.0 (January 2023). Four functions: GOVERN, MAP, MEASURE, MANAGE. Its Generative AI Profile is NIST AI 600-1."
  },
  {
   "term": "AI use-case inventory",
   "definition": "A central register of AI systems and use cases, recording owner, purpose, model, data, risk tier and approval status. It underpins risk tiering, audits and incident response."
  },
  {
   "term": "Chief AI Officer (CAIO)",
   "definition": "The executive accountable for an organization's AI strategy, risk posture and governance program."
  },
  {
   "term": "Proxy variable",
   "definition": "A feature that correlates with a protected attribute (such as postcode for ethnicity), letting a model reproduce bias even when the attribute is removed."
  },
  {
   "term": "Four-fifths rule",
   "definition": "A US adverse-impact screen: a group's selection rate below 80% of the highest group's rate suggests potential disparate impact that needs investigating."
  },
  {
   "term": "Blast radius",
   "definition": "How far the harm from an AI failure or compromise can spread, given the system's access, connected tools, data and users."
  },
  {
   "term": "Regulatory contamination",
   "definition": "Mixing regulated data into a shared AI asset (model, vector store, dataset), so that the whole asset inherits the strictest obligations that apply."
  },
  {
   "term": "AIBOM",
   "definition": "AI Bill of Materials: an inventory of AI components such as models, versions and hashes, datasets, fine-tunes and external AI services, extending the SBOM."
  },
  {
   "term": "Confidential computing",
   "definition": "Protecting data in use by computing inside a hardware-based, attested Trusted Execution Environment (TEE)."
  },
  {
   "term": "Human-on-the-loop (HOTL)",
   "definition": "An oversight model where the AI acts on its own while a human monitors and can intervene or stop it. Contrast with human-in-the-loop (HITL), where a human approves each decision."
  },
  {
   "term": "Automation bias",
   "definition": "The tendency to over-trust automated outputs, which turns human review into rubber-stamping."
  },
  {
   "term": "Exception record",
   "definition": "A governance artifact documenting an approved deviation from policy: the risk, compensating controls, the named approver and an expiry date."
  },
  {
   "term": "Shadow AI",
   "definition": "AI tools or features used without the organization's knowledge or approval, including AI added by default to sanctioned SaaS."
  }
 ]
};
