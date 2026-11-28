export const clinicalDocumentationEthicsLesson = {
  id: 'clinical-documentation-consent-and-confidentiality',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-14',
  addedOrder: 23,
  categoryId: 'healthcare_psychology',
  topic: 'Clinical Documentation & Ethics',
  title: 'Clinical Documentation, Informed Consent & Confidentiality',
  subtitle: 'Mastering Legal Records, Patient Autonomy, Privacy, SOAP Notes, and Safe Discharge',
  level: 'Beginner',
  time: '25–30 min',
  description: 'Understand the legal and ethical foundations of clinical documentation, distinguish objective facts from professional opinions, correct record errors transparently, obtain informed consent, assess decision-making capacity, protect patient confidentiality, structure SOAP progress notes, and prepare safe discharge summaries.',
  video: {
    youtubeId: 'w2PNMjpzbOk',
    title: 'Clinical Documentation, Informed Consent and Confidentiality'
  },

  stepsTitle: 'Five-Stage Clinical Documentation & Ethics Workflow',
  stepsIcon: '📋',
  stressSteps: [
    {
      title: 'Clinical Documentation',
      description: 'Create an accurate, timely, objective, and traceable record of patient assessment, decisions, interventions, and outcomes.'
    },
    {
      title: 'Informed Consent',
      description: 'Support patient autonomy through adequate disclosure, understanding, decision-making capacity, and voluntary agreement.'
    },
    {
      title: 'Confidentiality',
      description: 'Protect identifiable patient information and understand when disclosure is legally permitted or required.'
    },
    {
      title: 'Structured Progress Notes',
      description: 'Organise patient information using SOAP and related documentation frameworks.'
    },
    {
      title: 'Discharge Documentation',
      description: 'Communicate diagnoses, hospital course, medication changes, follow-up arrangements, and warning signs safely.'
    }
  ],

  frameworks: [
    {
      name: 'Five Functions of Clinical Documentation',
      items: [
        { init: 'L', label: 'Legal record' },
        { init: 'C', label: 'Clinical communication' },
        { init: 'A', label: 'Audit and quality assurance' },
        { init: 'C', label: 'Continuity of care' },
        { init: 'S', label: 'Patient safety' }
      ]
    },
    {
      name: 'Four Elements of Valid Informed Consent',
      items: [
        { init: 'C', label: 'Capacity' },
        { init: 'D', label: 'Disclosure' },
        { init: 'U', label: 'Understanding' },
        { init: 'V', label: 'Voluntariness' }
      ]
    },
    {
      name: 'Five Bioethical Principles',
      items: [
        { init: 'A', label: 'Autonomy' },
        { init: 'B', label: 'Beneficence' },
        { init: 'N', label: 'Non-maleficence' },
        { init: 'J', label: 'Justice' },
        { init: 'F', label: 'Fidelity' }
      ]
    },
    {
      name: 'NURSE Communication Framework',
      items: [
        { init: 'N', label: 'Naming' },
        { init: 'U', label: 'Understanding' },
        { init: 'R', label: 'Respecting' },
        { init: 'S', label: 'Supporting' },
        { init: 'E', label: 'Exploring' }
      ]
    },
    {
      name: 'SOAP Documentation',
      items: [
        { init: 'S', label: 'Subjective' },
        { init: 'O', label: 'Objective' },
        { init: 'A', label: 'Assessment' },
        { init: 'P', label: 'Plan' }
      ]
    },
    {
      name: 'Discharge Summary Components',
      items: [
        { init: 'D', label: 'Diagnosis' },
        { init: 'H', label: 'Hospital course' },
        { init: 'M', label: 'Medication reconciliation' },
        { init: 'F', label: 'Follow-up' },
        { init: 'R', label: 'Red flags' }
      ]
    }
  ],

  sections: [
    {
      id: 'introduction',
      heading: '1. Introduction: Why Clinical Documentation Matters',
      content: `
Clinical documentation is not simply administrative paperwork. It is an essential part of professional healthcare practice.

Imagine that a clinician administers an important medication, performs a procedure, or explains a significant treatment risk to a patient.

Several hours later, another healthcare professional needs to know exactly what happened.

If the action, findings, or discussion are not properly recorded, the next professional may be unable to verify what was done.

This can create problems for:

- Patient safety.
- Continuity of care.
- Clinical decision-making.
- Professional accountability.
- Quality assurance.
- Legal and regulatory review.

A commonly used documentation reminder is:

**"If it wasn't documented, it wasn't done."**

However, this should be understood as a practical warning, not an absolute legal rule. An undocumented intervention may still have occurred, and other evidence or testimony may be considered. Nevertheless, missing documentation makes it much harder to establish what care was provided.

**The central principle**

A good clinical record should accurately reflect what was assessed, observed, decided, communicated, performed, and evaluated.

It should be clear enough that another qualified professional can understand the patient's condition and the care provided without relying on guesswork.
      `
    },
    {
      id: 'legal-medical-record',
      heading: '2. The Legal Medical Record: More Than Paperwork',
      content: `
The medical record is an organised account of a patient's healthcare journey.

It may include:

- Patient history.
- Clinical assessments.
- Vital signs.
- Laboratory and imaging results.
- Diagnoses and treatment decisions.
- Medication orders and administration records.
- Consent discussions.
- Nursing observations.
- Procedure reports.
- Discharge summaries.
- Follow-up instructions.

**Five important functions of the medical record**

**1. Legal and professional accountability**

The record provides evidence of the assessment, decisions, and interventions documented by healthcare professionals.

Records may be reviewed during complaints, regulatory investigations, insurance disputes, or legal proceedings.

**2. Communication across healthcare teams**

A patient may be managed by doctors, nurses, pharmacists, physiotherapists, laboratory professionals, and other specialists.

The record helps these professionals share relevant information.

**3. Continuity of care**

When a patient moves between departments, shifts, hospitals, or healthcare providers, documentation helps preserve important clinical information.

**4. Quality assurance and clinical audit**

Healthcare organisations use records to evaluate care quality, identify errors, monitor outcomes, and improve clinical processes.

**5. Patient safety**

Accurate documentation can help prevent medication errors, repeated investigations, missed follow-ups, and communication failures.

**The medico-legal importance**

Clinical records may be requested during formal investigations or legal proceedings, depending on applicable laws and procedures.

Therefore, records should be treated as professional documents rather than informal personal notes.

**Important distinction**

The medical record is not necessarily identical to the entire legal record held by an organisation. What constitutes the official record can depend on local regulations, institutional policy, and the type of documentation involved.
      `
    },
    {
      id: 'objective-subjective',
      heading: '3. Objective Facts vs Professional Opinion',
      content: `
One of the most important documentation skills is distinguishing what you directly observed or measured from what you professionally inferred.

**A. Objective information**

Objective information consists of measurable or verifiable findings.

Examples include:

- Blood pressure: 154/98 mmHg.
- Heart rate: 74 beats per minute.
- Respiratory rate: 16 breaths per minute.
- Temperature: 37.1°C.
- Oxygen saturation: 98%.
- Laboratory values.
- Imaging findings.
- Directly observed patient behaviour.

Objective findings should be recorded accurately, including relevant units, dates, times, and measurement context.

**B. Subjective information**

Subjective information describes what the patient reports experiencing.

Examples:

- "I have had a headache since yesterday."
- "My chest feels tight."
- "I feel dizzy when I stand."
- "The medicine makes me nauseated."

These reports are clinically important even though they are not direct measurements.

**C. Professional opinion or clinical impression**

Clinical impressions are interpretations made by healthcare professionals using the available information.

Examples:

- The patient appears anxious during the consultation.
- Findings may be consistent with dehydration.
- The patient demonstrates difficulty understanding the medication schedule.

These statements should be clearly identified as observations or clinical assessments rather than presented as independently verified facts.

For example:

Instead of writing:

"Patient is confused."

A more useful entry could be:

"Patient asked the same question three times during the consultation and was unable to repeat the medication instructions."

If a clinical interpretation is relevant, it can be added separately:

"These observations raise concern about the patient's understanding of the medication schedule."

**Why this distinction matters**

A clinical record should allow the next professional to distinguish:

- What the patient said.
- What the clinician observed.
- What was measured.
- What the clinician concluded.

**Documentation timing**

Records should be completed promptly, ideally at the time of care or as soon as reasonably possible afterward.

Prompt documentation reduces the risk of omissions and memory errors.

If a late entry is necessary:

- Follow institutional policy.
- Identify it as a late entry or addendum.
- Record the actual date and time of entry.
- Identify the date and time of the event being described, if known.
- Do not backdate the entry.
- Do not imply that the note was written earlier than it actually was.

The electronic system should preserve the appropriate audit trail and timestamps.
      `
    },
    {
      id: 'bias-free-documentation',
      heading: '4. Eliminating Subjective Bias and Pejorative Labels',
      content: `
Clinical documentation should describe the patient respectfully and objectively.

Judgemental labels can influence how future healthcare professionals interpret a patient's behaviour.

Examples of inappropriate or unhelpful expressions include:

- Difficult patient.
- Non-compliant patient.
- Uncooperative.
- Attention-seeking.
- Frequent flyer.
- Drug seeker.

These expressions often communicate a judgement without explaining what actually happened.

**Replace labels with observable facts.**

Example 1:

Avoid:

"Patient is uncooperative."

Prefer:

"Patient declined the proposed procedure after the risks and benefits were discussed."

Example 2:

Avoid:

"Patient is non-compliant."

Prefer:

"Patient reports missing approximately three doses of the prescribed medication each week because of nausea."

Example 3:

Avoid:

"Patient is difficult."

Prefer:

"Patient raised their voice during the consultation and requested to speak with the supervising clinician."

Example 4:

Avoid:

"Patient is drug-seeking."

Prefer:

"Patient requested additional analgesia and reported persistent pain despite the current medication schedule."

**Why objective language is important**

It:

- Reduces stigma.
- Improves clinical communication.
- Helps identify actual barriers to care.
- Makes records more useful during audits and reviews.
- Supports respectful, person-centred care.

**A useful documentation test**

Ask yourself:

"Could another professional independently understand or verify what I have written?"

If the answer is no, replace the judgement with specific observations, patient statements, or relevant clinical findings.

Document relevant quotations accurately and distinguish them from your own interpretation.
      `
    },
    {
      id: 'correcting-errors',
      heading: '5. Correcting Clinical Documentation Errors',
      content: `
Healthcare professionals sometimes make documentation mistakes.

Examples include:

- Entering an incorrect medication dose.
- Recording the wrong date.
- Selecting the wrong patient record.
- Typing an incorrect vital sign.
- Omitting an important observation.

The important issue is how the error is corrected.

**A. Corrections in paper records**

The exact procedure depends on institutional and legal requirements, but a commonly used approach is:

1. Draw a single line through the incorrect entry so that it remains readable.
2. Enter the correct information clearly.
3. Identify the correction as required by local policy.
4. Add the date, time, and initials or signature of the person making the correction.
5. Provide an explanation when necessary.

Never use correction fluid, erase the original entry, or obscure the original information.

The purpose is to preserve the original record and make the correction transparent.

**B. Corrections in electronic health records**

Electronic health records generally maintain audit trails.

These may record:

- Who created the entry.
- Who modified it.
- When it was modified.
- What information was changed.
- Whether an addendum or correction was entered.

Follow the authorised correction and amendment process.

Do not delete, overwrite, or alter records outside the approved workflow.

**C. Late entries and addenda**

A late entry records information that was not entered at the appropriate time.

An addendum adds relevant information to an existing record.

Both should be clearly identified and dated according to policy.

**Why record integrity matters**

A trustworthy record should preserve the history of what was documented and how it was subsequently corrected.

Transparency protects patients, supports professional accountability, and maintains the reliability of the clinical record.
      `
    },
    {
      id: 'informed-consent',
      heading: '6. Informed Consent: More Than a Signature',
      content: `
Informed consent is a fundamental part of ethical healthcare practice.

It protects the patient's right to make decisions about their own body and medical treatment.

Historically, some healthcare systems operated through a paternalistic model.

Under biomedical paternalism:

- The clinician held most of the decision-making authority.
- The patient was often treated as a passive recipient.
- Treatment decisions were frequently made with limited patient participation.

Modern healthcare increasingly emphasises shared decision-making.

In this approach:

- Clinicians contribute medical knowledge and professional expertise.
- Patients contribute their preferences, values, experiences, and personal goals.
- Treatment decisions are discussed collaboratively.

**What is informed consent?**

Informed consent is an ongoing communication and decision-making process through which a patient receives relevant information, understands the proposed intervention, and voluntarily agrees to it.

It is not simply a signature on a form.

A signed form may provide evidence that a discussion occurred, but it does not automatically prove that consent was informed or voluntary.

**What should the discussion include?**

Depending on the intervention and applicable requirements, clinicians should explain:

- The diagnosis or clinical problem.
- The proposed procedure or treatment.
- The expected benefits.
- Material risks and possible complications.
- Reasonable alternatives.
- The likely consequences of declining treatment.
- Relevant uncertainties.
- Opportunities to ask questions.

**Example**

A patient is advised to undergo surgery.

The clinician should discuss the purpose of the operation, expected benefits, important risks, reasonable alternatives, and what may happen without surgery.

The patient should have an opportunity to consider the information and make a voluntary decision.

**Consent is ongoing**

A patient may ask further questions, change their mind, or withdraw consent, subject to the relevant clinical and legal circumstances.

For major procedures, the consent process should be appropriately documented.

**The central principle**

Informed consent is primarily about respecting patient autonomy and supporting an informed decision—not merely obtaining legal paperwork.
      `
    },
    {
      id: 'four-pillars-consent',
      heading: '7. The Four Elements of Valid Informed Consent',
      content: `
A commonly taught framework identifies four important elements of valid informed consent.

**1. Decision-making capacity**

The patient must have the relevant capacity to make the particular decision at that time.

**2. Adequate disclosure**

The patient must receive relevant information about the proposed intervention, benefits, material risks, and reasonable alternatives.

**3. Understanding**

The patient must be able to understand and use the relevant information when making the decision.

**4. Voluntariness**

The decision must be made freely, without coercion or improper pressure.

These four elements work together.

**A. Disclosure**

The clinician explains the proposed treatment and relevant information in language appropriate to the patient.

A dense medical pamphlet alone may not be sufficient.

**B. Understanding**

The patient needs to understand the information rather than merely hear it.

A useful technique is teach-back.

The clinician might say:

"I want to make sure I explained this clearly. Could you tell me in your own words what the procedure is intended to achieve?"

Teach-back checks the effectiveness of communication. It is not an examination of the patient.

**C. Voluntariness**

The patient should be free to make a decision without threats, coercion, or undue influence.

Family members may offer advice and support, but they should not improperly control the decision of an adult patient who has decision-making capacity.

**D. Capacity**

Capacity is discussed in detail in the next section.

**Important point**

The precise legal requirements for consent vary across jurisdictions, types of intervention, and patient circumstances. This four-part framework is a useful educational model, not a substitute for local legal requirements.
      `
    },
    {
      id: 'capacity',
      heading: '8. Decision-Making Capacity: Understanding the Gray Areas',
      content: `
Decision-making capacity refers to a person's ability to make a particular healthcare decision.

It should not be treated as a permanent, all-or-nothing label.

Capacity is generally:

- Decision-specific.
- Time-specific.
- Potentially fluctuating.

A person may have capacity to make one decision but not another, depending on the complexity of the decision and their current condition.

**Four commonly assessed abilities**

A widely used clinical framework examines whether the person can:

**1. Understand**

Understand the relevant information about the proposed decision.

**2. Retain**

Retain that information long enough to make the decision.

**3. Use or weigh**

Consider the benefits, risks, alternatives, and likely consequences.

**4. Communicate**

Communicate a decision by any appropriate means.

**Clinical example**

A patient may be able to consent to a routine blood test but struggle to understand a complex, high-risk surgical procedure.

The clinician should assess capacity for the specific decision rather than assuming that one assessment applies to every decision.

**Intoxication and capacity**

Alcohol or drug intoxication can affect attention, memory, reasoning, and decision-making.

However, intoxication does not automatically establish incapacity in every situation.

The clinician must assess the person's actual decision-making abilities and consider whether the decision can safely be delayed until the person is able to participate more effectively.

**Sensory impairment**

Hearing and visual difficulties can interfere with assessment.

For example, an older patient may perform poorly on a cognitive screening test because they cannot hear the instructions or see the material clearly.

Before interpreting the result, clinicians should:

- Check whether the patient has their glasses.
- Ensure hearing aids are available and functioning.
- Use appropriate communication aids.
- Provide an accessible environment.
- Consider language and communication barriers.

**Important distinction: Capacity vs legal competence**

Capacity is generally a clinical and decision-specific assessment.

Competence is often a legal status determined under applicable law.

The terms should not be used interchangeably without considering the jurisdiction.

**If a patient lacks capacity**

Follow applicable law and institutional procedures for substitute decision-making, advance directives, best-interest decisions, or other authorised processes.

Always involve the patient as much as possible, even when they cannot make the final decision independently.
      `
    },
    {
      id: 'exceptions-consent',
      heading: '9. Exceptions and Ethical Boundaries in Consent',
      content: `
Although informed consent is a fundamental requirement, there are limited circumstances in which treatment may proceed without obtaining the patient's explicit consent in the usual way.

The legal rules vary considerably by jurisdiction.

**A. Emergency treatment**

In a genuine emergency, a patient may be unconscious or unable to communicate while facing an immediate threat to life or serious harm.

Where the legal requirements are satisfied, clinicians may provide necessary emergency treatment without first obtaining explicit consent.

This is often described through the doctrine of emergency or implied consent.

The treatment should be limited to what is reasonably necessary to address the emergency.

If the patient regains decision-making capacity, further decisions should involve the patient.

**B. Patients lacking decision-making capacity**

If a patient cannot make the relevant decision, clinicians should follow the applicable legal process.

This may involve:

- An authorised substitute decision-maker.
- An applicable advance directive.
- A legally recognised representative.
- A best-interest or equivalent decision-making process.

**C. Therapeutic privilege**

Therapeutic privilege refers to a very narrow and legally sensitive situation in which certain information may be withheld temporarily because disclosure is expected to cause serious harm.

It is not a general permission to hide information because it may upset the patient.

It should never be used simply to avoid difficult conversations or protect the clinician from discomfort.

Its scope and legal recognition vary by jurisdiction.

**Clinical principle**

The patient's right to receive information and participate in decisions should remain central.

When an exception is relied upon, clinicians should document the circumstances, rationale, decisions made, and actions taken according to applicable law and policy.
      `
    },
    {
      id: 'bioethics',
      heading: '10. Five Foundational Principles of Healthcare Ethics',
      content: `
Healthcare decisions are guided by important ethical principles.

Five commonly taught principles are autonomy, beneficence, non-maleficence, justice, and fidelity.

**1. Autonomy**

Respecting a patient's right to make informed decisions about their healthcare.

Example:

A patient with decision-making capacity declines a proposed treatment after receiving appropriate information.

**2. Beneficence**

Acting in ways intended to benefit the patient.

Example:

Recommending a treatment that is clinically appropriate and likely to improve the patient's health.

**3. Non-maleficence**

Avoiding or minimising unnecessary harm.

Example:

Checking allergies and medication interactions before prescribing or administering a drug.

**4. Justice**

Treating people fairly and distributing healthcare resources equitably.

Example:

Providing appropriate care without discrimination based on social status, gender, income, or background.

**5. Fidelity**

Maintaining professional trust, honesty, reliability, and commitment to professional responsibilities.

Example:

Following through on agreed clinical actions and communicating honestly with patients.

**Why these principles matter**

Ethical principles can sometimes create tension.

For example, a patient may refuse a treatment that the clinician believes would be beneficial.

Respecting autonomy and promoting beneficence may require careful discussion rather than simply imposing the clinician's preference.

Ethical healthcare involves balancing relevant principles while respecting applicable law and professional standards.
      `
    },
    {
      id: 'confidentiality',
      heading: '11. Patient Confidentiality and Privacy',
      content: `
Patient confidentiality is a fundamental part of the clinician–patient relationship.

Patients may need to discuss sensitive information such as:

- Mental health symptoms.
- Substance use.
- Sexual history.
- Family circumstances.
- Financial difficulties.
- Infectious diseases.
- Personal and social problems.

When patients trust healthcare professionals to handle this information responsibly, they may feel more comfortable sharing information relevant to diagnosis and treatment.

A confidentiality breach can damage trust, discourage future care-seeking, and expose patients to stigma or discrimination.

**What is confidential information?**

Confidential information includes identifiable information about a patient's health, treatment, and personal circumstances that should be protected from unauthorised access or disclosure.

**Everyday confidentiality risks**

**1. Conversations in public spaces**

Discussing identifiable patient information in elevators, cafeterias, corridors, or public waiting areas can expose private information.

**2. Unsecured paper records**

Leaving patient charts, prescriptions, reports, or discharge documents visible to unauthorised people can result in a privacy breach.

**3. Digital communication**

Sending identifiable clinical photographs or health information through unapproved or insecure messaging channels can expose sensitive data.

Use only communication systems authorised by the healthcare organisation and applicable privacy requirements.

**4. Family members and visitors**

Family involvement does not automatically authorise access to an adult patient's confidential information.

Where the patient has decision-making capacity, seek appropriate permission before sharing information with family members, unless a recognised legal exception applies.

**5. Telephone and voicemail communication**

Avoid leaving unnecessary sensitive health information in voicemail messages or with people whose authority to receive the information has not been established.

A minimal message may be appropriate, such as:

"This is the clinic calling. Please contact us."

The exact procedure should follow patient preferences and institutional policy.

**Clinical principle**

Confidentiality is not simply about avoiding intentional disclosure.

It also requires attention to everyday conversations, physical documents, digital systems, and who can access patient information.
      `
    },
    {
      id: 'hipaa',
      heading: '12. HIPAA and the Treatment, Payment, and Operations Framework',
      content: `
The Health Insurance Portability and Accountability Act (HIPAA) is a United States federal law that includes important protections for health information.

Its Privacy Rule establishes standards for protecting protected health information (PHI).

PHI generally refers to individually identifiable health information held or transmitted by covered entities and their business associates, subject to the rule's definitions and requirements.

**The TPO framework**

HIPAA permits certain uses and disclosures of protected health information for:

**T — Treatment**

Sharing relevant patient information with healthcare professionals involved in providing care.

Example:

A physician shares relevant laboratory results with a specialist involved in the patient's treatment.

**P — Payment**

Using or sharing relevant information for billing and payment activities.

Example:

Submitting appropriate documentation to a health insurer to support a claim.

**O — Healthcare Operations**

Using information for certain organisational activities.

Examples may include:

- Quality assessment.
- Healthcare accreditation.
- Certain administrative activities.
- Professional training, subject to applicable requirements.

**Important qualification**

TPO is not a blanket permission to share all patient information with anyone.

HIPAA contains specific requirements and limitations. Other laws may also apply.

The minimum necessary standard generally applies to many uses and disclosures, but it does not apply to every disclosure, including certain treatment disclosures.

**Is HIPAA applicable everywhere?**

No.

HIPAA is a United States law. It should not be treated as the universal privacy law for every country.

Healthcare professionals in India must consider applicable Indian privacy, data protection, healthcare, and professional confidentiality requirements, along with institutional policy.

**Clinical takeaway**

Always know which privacy rules apply to your workplace and use approved systems for handling patient information.
      `
    },
    {
      id: 'confidentiality-exceptions',
      heading: '13. When Can Confidentiality Be Disclosed?',
      content: `
Confidentiality is a fundamental professional duty, but it is not absolute.

Certain disclosures may be legally required or permitted to protect patients, other people, or public health.

The exact requirements depend on the applicable jurisdiction.

**1. Serious threats to identifiable individuals**

In some jurisdictions, clinicians may have a legal duty or permission to take protective action when a patient makes a credible threat of serious violence against an identifiable person.

The legal principles associated with the Tarasoff case are particularly relevant in certain United States jurisdictions.

However, there is no single universal Tarasoff rule. The required response may differ across locations.

**2. Serious risk of self-harm**

A serious and imminent risk of suicide or other significant self-harm may justify protective action and limited information sharing under applicable law.

The appropriate response depends on clinical assessment, emergency procedures, and legal requirements.

**3. Suspected abuse or neglect**

Certain professionals are legally required to report suspected abuse or neglect involving children or other protected or vulnerable individuals.

The reporting duty and its scope vary by jurisdiction.

**4. Public health reporting**

Certain infectious diseases and public health events may be subject to mandatory notification.

Examples in many jurisdictions include diseases such as tuberculosis and cholera.

Reporting supports surveillance, outbreak investigation, and public health protection.

**5. Court orders and legal requirements**

A valid court order or other legally binding requirement may require disclosure of specified information.

A subpoena does not always automatically authorise unrestricted release of the entire medical record. Its validity, scope, and applicable legal procedures must be reviewed.

**The minimum necessary principle**

When disclosure is legally permitted or required, share only the information necessary for the specific purpose, subject to the applicable legal rules.

Do not disclose unrelated medical details simply because some information must be shared.

**Clinical response**

Before disclosing confidential information:

- Identify the legal or safety basis.
- Follow institutional policy.
- Consult the appropriate supervisor or privacy officer when necessary.
- Document the reason for disclosure.
- Limit the information shared as required.
      `
    },
    {
      id: 'communication-framework',
      heading: '14. Communication Framework: Building Trust and Understanding',
      content: `
Legal and ethical requirements become meaningful only when they are translated into everyday communication.

A practical approach combines clear explanations, patient participation, and verification of understanding.

**Step 1: Establish confidentiality boundaries**

Explain how patient information will be handled and describe important limitations.

Example:

"What we discuss is treated confidentially. There are certain legal and safety situations where information may need to be shared, and I will explain those circumstances."

The explanation should reflect the actual legal and professional rules applicable to the setting.

**Step 2: Use Ask–Tell–Ask**

This is a useful communication method.

**Ask**

Explore what the patient already knows or wants to know.

Example:

"What have you understood about the treatment so far?"

**Tell**

Provide relevant information in clear, manageable language.

Example:

"This medication is intended to control your blood pressure and reduce the risk of future complications."

**Ask again**

Check the patient's understanding and invite questions.

Example:

"How does that explanation fit with what you were expecting?"

**Step 3: Use teach-back**

Ask the patient to explain the important instructions in their own words.

Example:

"Just so I know I explained it clearly, could you tell me how you will take this medicine at home?"

**Step 4: Use minimum necessary disclosure**

Share only the information required for the legitimate clinical, legal, or safety purpose, subject to applicable rules.

**Step 5: Document important discussions**

Record relevant information about:

- What was explained.
- Questions raised.
- Patient understanding.
- Decisions made.
- Consent or refusal.
- Any required follow-up.

**The goal**

Patients should understand their rights, feel respected, and have an opportunity to participate meaningfully in decisions about their care.
      `
    },
    {
      id: 'soap-origin',
      heading: '15. SOAP Notes: A Structured Language for Healthcare',
      content: `
Healthcare teams need a consistent method for documenting patient progress.

Without structure, records may become disorganised, repetitive, and difficult to interpret.

The Problem-Oriented Medical Record (POMR), associated with physician Lawrence Weed in the late 1960s, helped establish a systematic approach to organising clinical information.

SOAP is one of the best-known formats used for clinical progress notes.

SOAP stands for:

- S — Subjective.
- O — Objective.
- A — Assessment.
- P — Plan.

**Why SOAP is useful**

It separates the patient's reported experience from measurable clinical findings, then organises the clinician's interpretation and next steps.

It helps healthcare professionals:

- Communicate clinical reasoning.
- Record progress.
- Identify unresolved problems.
- Plan treatment.
- Support continuity of care.

**A simple SOAP workflow**

Patient report → Measured findings → Clinical interpretation → Treatment plan.

The exact content required depends on the healthcare setting, profession, and documentation policy.
      `
    },
    {
      id: 'soap-subjective',
      heading: '16. S — Subjective: The Patient’s Voice',
      content: `
The Subjective section records information reported by the patient or another appropriate source.

It describes the patient's experience rather than findings independently measured by the clinician.

**Common elements**

- Chief complaint.
- History of present illness.
- Patient-reported symptoms.
- Pain score.
- Relevant medical history.
- Medication history.
- Self-reported medication adherence.
- Patient concerns and preferences.

**Example**

"Patient reports a persistent dry cough for three weeks. States that lisinopril was stopped five days ago because of a constant throat tickle."

Notice that the entry identifies what the patient reported.

The statement does not yet establish the cause of the cough.

**Why patient language matters**

A patient's description may provide valuable information about:

- Symptom onset.
- Duration.
- Severity.
- Aggravating factors.
- Relieving factors.
- Medication effects.
- Treatment concerns.

Relevant patient statements may be recorded in quotation marks when exact wording is clinically important.

**Important distinction**

Subjective information is not unimportant or unreliable simply because it is reported by the patient.

Pain, dizziness, nausea, and breathlessness are genuine clinical experiences even when they cannot be measured directly.

The key is to identify the source of the information accurately.
      `
    },
    {
      id: 'soap-objective',
      heading: '17. O — Objective: Measurable Clinical Findings',
      content: `
The Objective section contains measurable, observable, or otherwise verifiable findings obtained through clinical assessment.

**Common elements**

- Blood pressure.
- Heart rate.
- Respiratory rate.
- Temperature.
- Oxygen saturation.
- Physical examination findings.
- Laboratory results.
- Imaging findings.
- Relevant monitoring results.
- Medication administration information.

**Example**

BP: 154/98 mmHg.

HR: 74 beats/minute, regular.

RR: 16 breaths/minute.

Lung examination: Clear breath sounds bilaterally.

Medication count: 12 of 30 tablets remaining, if verified during the encounter.

**Important documentation rules**

- Include appropriate measurement units.
- Identify the date and time where relevant.
- Record the source of the finding.
- Avoid inventing values or filling gaps with assumptions.
- Do not label a clinical interpretation as a direct measurement.

**Connecting Subjective and Objective information**

The patient reports a persistent cough and stopping medication.

The clinician records the measured blood pressure and examination findings separately.

Both types of information contribute to clinical assessment, but they should not be confused with one another.
      `
    },
    {
      id: 'soap-assessment',
      heading: '18. A — Assessment: Clinical Interpretation',
      content: `
The Assessment section is the clinician's synthesis of the available subjective and objective information.

It explains what the findings may mean clinically.

It may include:

- Working diagnosis.
- Numbered problem list.
- Differential diagnoses.
- Clinical reasoning.
- Current disease status.
- Response to previous treatment.
- Relevant risk assessment.

**Example**

Based on the patient's reported persistent cough, medication history, and measured blood pressure, the clinician may consider:

1. Elevated blood pressure requiring further assessment and management.
2. Persistent cough potentially associated with lisinopril.
3. Medication discontinuation related to the patient's concern about the cough.

ACE inhibitors such as lisinopril can cause cough in some patients. One proposed mechanism involves increased bradykinin levels.

However, the clinician should consider other possible causes of cough rather than assuming that lisinopril is definitively responsible.

**Clinical reasoning**

A good assessment should demonstrate how the available information supports the clinician's conclusions.

Avoid making unsupported claims.

For example, an elevated blood pressure reading alone does not necessarily establish a chronic diagnosis or prove that a patient's hypertension is uncontrolled.

Interpret findings using the patient's history, repeated measurements where appropriate, and relevant clinical guidance.
      `
    },
    {
      id: 'soap-plan',
      heading: '19. P — Plan: The Next Steps in Care',
      content: `
The Plan section describes the proposed actions following the clinical assessment.

It should be specific enough to guide subsequent care.

**Common elements**

**1. Pharmacotherapy**

Record medication decisions, including relevant details such as:

- Medicine name.
- Dose.
- Route.
- Frequency.
- Duration, when applicable.
- Important monitoring requirements.

**2. Investigations**

Document required laboratory tests, imaging, or other diagnostic procedures.

**3. Referrals and consultations**

Identify referrals to specialists or other healthcare professionals.

**4. Patient counselling**

Record important information provided about:

- Medication use.
- Adverse effects.
- Lifestyle modifications.
- Warning signs.
- Self-monitoring.

**5. Follow-up**

Specify when and where the patient should be reviewed.

**Example**

For a patient with persistent cough while taking lisinopril, a clinician may consider whether the medication is contributing to the symptom.

If the clinician determines that a change is appropriate, the plan should document the actual medication decision, relevant alternatives, counselling, monitoring, and follow-up.

Any new antihypertensive prescription must be based on individual clinical assessment and appropriate prescribing guidance.

**Important distinction**

A plan should record what was actually decided and ordered.

It should not document an intervention as completed when it has only been proposed or discussed.
      `
    },
    {
      id: 'sopie-evaluation',
      heading: '20. SOAP, SOAPIE and SOPIE: Evaluating the Outcome',
      content: `
SOAP is a structured progress-note framework.

In some nursing and clinical documentation settings, additional elements are included to make the care process more explicit.

One commonly used nursing format is SOAPIE:

- S — Subjective.
- O — Objective.
- A — Assessment.
- P — Plan.
- I — Intervention.
- E — Evaluation.

SOPIE is another arrangement used in some settings:

- S — Subjective.
- O — Objective.
- P — Planning.
- I — Intervention.
- E — Evaluation.

Terminology and local use may vary.

**I — Intervention**

This section records the actual care delivered.

Examples:

- Medication administered.
- Wound dressing completed.
- Patient education provided.
- Monitoring performed.
- Referral arranged.

**E — Evaluation**

This section records the patient's response to the intervention.

Examples:

- Pain score reduced from 8/10 to 4/10.
- Patient correctly demonstrated inhaler technique.
- Blood pressure improved following the intervention.
- Patient reported an adverse effect.
- Treatment goal not achieved and further review required.

**Why evaluation matters**

Patient care does not end when a prescription is written.

Clinicians must assess whether the intervention worked, whether adverse effects occurred, and whether the plan needs adjustment.

**Example**

A patient receives treatment for hypertension.

At a later follow-up, the clinician records:

- Blood pressure measurement.
- Patient-reported symptoms.
- Medication adherence.
- Adverse effects.
- Response to the treatment plan.

The next decision should be based on the updated clinical information.

**Clinical principle**

Documentation should show not only what was planned, but also what was actually done and what happened afterward.
      `
    },
    {
      id: 'discharge-summary',
      heading: '21. Discharge Summary: A High-Risk Clinical Handover',
      content: `
Discharge is an important transition in the patient's healthcare journey.

The patient moves from hospital-based care to home, rehabilitation, another facility, or another care provider.

Information may need to be transferred between multiple professionals.

If important details are missing, the patient may experience medication errors, missed appointments, delayed treatment, or avoidable readmission.

A useful discharge summary should communicate five major components.

**1. Diagnosis**

Include the relevant admission diagnosis and final confirmed diagnosis.

Clearly distinguish confirmed conditions from unresolved or suspected diagnoses.

**2. Hospital course**

Provide a concise summary of:

- Important events during admission.
- Major investigations.
- Procedures performed.
- Treatment provided.
- Significant complications.
- Clinical response.
- Outstanding issues.

**3. Medication reconciliation**

Compare the patient's pre-admission medication list with the medication plan at discharge.

Clearly document:

- New medications.
- Continued medications.
- Stopped medications.
- Modified doses.
- Route and frequency.
- Duration of treatment.
- Relevant reasons for changes.

For example, if a medication is stopped because of a suspected adverse drug reaction, document the reason and any required follow-up.

Short-course treatments, such as antibiotics or steroid tapers, should have clear duration and stopping instructions.

**4. Follow-up arrangements**

Specify relevant:

- Follow-up date.
- Time.
- Clinic or healthcare provider.
- Required investigations.
- Referral arrangements.

If an appointment has not yet been confirmed, explain the next step rather than presenting it as already booked.

**5. Red-flag warning signs**

Give clear instructions about symptoms that require urgent assessment.

For example:

"Seek urgent medical assessment if you develop worsening chest pain, severe breathlessness, or sudden fainting."

Where appropriate, specify measurable thresholds and the action the patient should take.

Avoid vague instructions such as:

"Return if feeling worse."

Instead, explain what symptoms matter, how urgently the patient should act, and whom to contact.

**Patient understanding**

Discharge instructions should use understandable language.

Check that the patient or authorised caregiver understands the medication schedule, follow-up plan, and warning signs.

**The purpose**

A discharge summary is not simply a record that the patient left the hospital.

It is a communication tool designed to support safe and continuous care after discharge.
      `
    },
    {
      id: 'integrated-case',
      heading: '22. Integrated Clinical Case: From Documentation to Safe Discharge',
      content: `
Consider a patient who presents with a persistent dry cough and a history of hypertension.

The patient reports that they stopped taking lisinopril five days ago because of throat irritation.

The clinician records a blood pressure reading of 154/98 mmHg.

This case demonstrates how the different documentation concepts fit together.

**Step 1: Subjective information**

"Patient reports persistent dry cough for three weeks. States that lisinopril was stopped five days ago because of throat irritation."

**Step 2: Objective information**

BP: 154/98 mmHg.

HR: 74 beats/minute, regular.

RR: 16 breaths/minute.

Lung examination: Clear breath sounds bilaterally.

**Step 3: Assessment**

- Elevated blood pressure requiring clinical review.
- Persistent cough.
- Possible association between cough and ACE inhibitor use.
- Medication discontinuation associated with reported symptoms.

**Step 4: Plan**

The clinician reviews possible causes, considers an appropriate alternative treatment if indicated, discusses medication risks and benefits, and arranges blood pressure monitoring.

**Step 5: Patient communication**

The clinician explains:

- Why blood pressure treatment is important.
- Why the cough needs assessment.
- What the proposed treatment change involves.
- What adverse effects should be reported.
- When follow-up is required.

The patient is invited to ask questions and explain the plan in their own words.

**Step 6: Evaluation**

At follow-up, the clinician reviews:

- Blood pressure.
- Symptom progression.
- Medication adherence.
- Possible adverse effects.
- Need for further treatment adjustment.

**Step 7: Discharge or transition documentation**

If the patient is discharged from hospital or transferred to another care setting, the summary should communicate the diagnosis, treatment changes, relevant history, follow-up requirements, and warning signs.

**What does this case teach us?**

Clinical documentation is not an isolated writing task.

It connects patient experience, measurable findings, clinical reasoning, ethical communication, treatment decisions, and evaluation.

A clear record helps the next professional continue care safely.
      `
    },
    {
      id: 'key-takeaways',
      heading: '23. Key Takeaways: Documentation Is a Clinical Safety Skill',
      content: `
The quality of clinical documentation directly affects how effectively healthcare professionals communicate and coordinate care.

Remember these essential principles:

**1. Document accurately**

Record what was assessed, observed, communicated, performed, and evaluated.

**2. Separate facts from interpretation**

Distinguish patient reports, objective findings, and professional clinical impressions.

**3. Avoid judgemental labels**

Describe observable behaviour and relevant patient statements instead of using pejorative terms.

**4. Correct errors transparently**

Preserve the original record and follow the approved correction process.

**5. Treat informed consent as a process**

A signature alone does not establish valid informed consent.

**6. Respect decision-making capacity**

Assess the patient's ability to make the specific decision at the relevant time.

**7. Protect confidentiality**

Avoid unnecessary disclosure and follow the privacy laws applicable to your jurisdiction.

**8. Use structured documentation**

SOAP, SOAPIE, and SOPIE help organise clinical information and care activities.

**9. Close the loop**

Evaluate whether interventions achieved their intended outcomes.

**10. Prepare safe discharge documentation**

Ensure that diagnoses, medication changes, follow-up arrangements, and warning signs are clearly communicated.

**Final clinical message**

Your clinical record is more than a description of what happened.

It is a communication tool, a professional responsibility, and an important part of patient safety.

A well-written clinical note helps ensure that the next healthcare professional knows what the patient needs, what has already been done, and what must happen next.
      `
    }
  ],

  keyPoints: [
    'Clinical documentation supports patient safety, communication, continuity of care, legal accountability, and quality assurance.',
    'The phrase "if it was not documented, it was not done" is a practical warning rather than an absolute legal rule.',
    'Objective information includes measurable findings such as vital signs and laboratory results.',
    'Subjective information includes symptoms and experiences reported by the patient.',
    'Clinical impressions should be distinguished from direct observations and measurements.',
    'Documentation should be timely, accurate, complete, and traceable.',
    'Late entries and addenda should be clearly identified and should never be backdated.',
    'Pejorative labels should be replaced with observable behaviour and relevant patient statements.',
    'Paper and electronic record corrections must follow approved procedures and preserve record integrity.',
    'Informed consent is an ongoing communication process, not merely a signed form.',
    'The four commonly taught elements of informed consent are capacity, disclosure, understanding, and voluntariness.',
    'Decision-making capacity is specific to the decision and the time of assessment.',
    'Capacity should not be confused with legal competence.',
    'Emergency treatment without explicit consent is subject to specific legal and clinical requirements.',
    'The five ethical principles are autonomy, beneficence, non-maleficence, justice, and fidelity.',
    'Patient confidentiality supports trust and honest communication.',
    'HIPAA is a United States privacy law and is not a universal international privacy framework.',
    'TPO refers to treatment, payment, and healthcare operations under HIPAA.',
    'Confidentiality may have limited legal exceptions, including certain safety, abuse-reporting, public-health, and court-related circumstances.',
    'Minimum necessary disclosure limits information sharing where the relevant rule applies.',
    'SOAP stands for Subjective, Objective, Assessment, and Plan.',
    'SOAPIE adds Intervention and Evaluation.',
    'SOPIE is a related documentation structure used in some settings.',
    'Discharge summaries should include diagnosis, hospital course, medication reconciliation, follow-up, and red-flag instructions.'
  ],

  rapid: [
    {
      term: 'Clinical Documentation',
      definition: 'The structured recording of patient information, clinical decisions, interventions, and outcomes.'
    },
    {
      term: 'Medical Record',
      definition: 'The organised record of a patien’ healthcare history, assessments, treatment, and progress.'
    },
    {
      term: 'Contemporaneous Documentation',
      definition: 'Recording information at the time of care or as soon as reasonably possible afterward.'
    },
    {
      term: 'Late Entry',
      definition: 'An entry made after the event, clearly identified with the actual date and time of documentation.'
    },
    {
      term: 'Addendum',
      definition: 'Additional information appended to an existing clinical record without obscuring the original entry.'
    },
    {
      term: 'Objective Data',
      definition: 'Measurable or verifiable findings such as blood pressure, temperature, and laboratory results.'
    },
    {
      term: 'Subjective Data',
      definition: 'Symptoms and experiences reported by the patient.'
    },
    {
      term: 'Clinical Impression',
      definition: 'A professional interpretation based on available clinical information.'
    },
    {
      term: 'Pejorative Label',
      definition: 'A judgemental or stigmatising description that should be replaced by factual observations.'
    },
    {
      term: 'Informed Consent',
      definition: 'An ongoing process of information sharing and voluntary decision-making about healthcare.'
    },
    {
      term: 'Capacity',
      definition: 'The ability to make a particular decision at a particular time.'
    },
    {
      term: 'Disclosure',
      definition: 'Providing relevant information about a proposed treatment, risks, benefits, and alternatives.'
    },
    {
      term: 'Voluntariness',
      definition: 'Making a decision freely without coercion or undue influence.'
    },
    {
      term: 'Teach-Back',
      definition: 'A communication method in which the patient explains important information in their own words.'
    },
    {
      term: 'Autonomy',
      definition: 'Respecting a patien’ right to make informed healthcare decisions.'
    },
    {
      term: 'Beneficence',
      definition: 'Acting to promote the patien’ wellbeing.'
    },
    {
      term: 'Non-maleficence',
      definition: 'Avoiding or minimising unnecessary harm.'
    },
    {
      term: 'Justice',
      definition: 'Fair and equitable treatment and distribution of healthcare resources.'
    },
    {
      term: 'Fidelity',
      definition: 'Maintaining professional trust, honesty, and reliability.'
    },
    {
      term: 'Confidentiality',
      definition: 'Protecting private patient information against unauthorised access or disclosure.'
    },
    {
      term: 'HIPAA',
      definition: 'United States federal legislation that includes protections for individually identifiable health information.'
    },
    {
      term: 'TPO',
      definition: 'Treatment, Payment, and Healthcare Operations under the HIPAA framework.'
    },
    {
      term: 'Minimum Necessary',
      definition: 'Limiting relevant information use or disclosure to what is necessary for the permitted purpose, where applicable.'
    },
    {
      term: 'SOAP',
      definition: 'Subjective, Objective, Assessment, and Plan.'
    },
    {
      term: 'SOAPIE',
      definition: 'Subjective, Objective, Assessment, Plan, Intervention, and Evaluation.'
    },
    {
      term: 'Medication Reconciliation',
      definition: 'Comparing medication lists and documenting changes during transitions of care.'
    },
    {
      term: 'Discharge Summary',
      definition: 'A clinical handover describing diagnosis, hospital course, medication changes, follow-up, and warning signs.'
    }
  ],

  animation: 'clinical-documentation-and-ethics',

  quiz: [
    {
      question: 'What is the primary purpose of clinical documentation?',
      options: [
        'To complete administrative tasks only',
        'To record and communicate patient care accurately and support continuity and safety',
        'To protect healthcare professionals by avoiding all patient discussions',
        'To replace direct communication between healthcare professionals'
      ],
      answer: 1,
      explanation: 'Clinical documentation supports patient safety, continuity of care, communication, accountability, and quality assurance.'
    },
    {
      question: 'The statement "If it was not documented, it was not done" should be understood as:',
      options: [
        'An absolute legal rule in every jurisdiction',
        'A practical warning about the importance of documentation',
        'A rule that prevents patients from giving evidence',
        'A statement that makes all undocumented care impossible'
      ],
      answer: 1,
      explanation: 'The phrase highlights the evidentiary importance of records, but an undocumented action may still be established through other evidence.'
    },
    {
      question: 'Which of the following is an example of objective clinical information?',
      options: [
        'Patient feels dizzy',
        'Patient says the medicine is unpleasant',
        'Blood pressure is 154/98 mmHg',
        'Patient believes the illness is serious'
      ],
      answer: 2,
      explanation: 'Blood pressure is a measurable clinical finding. The other options describe patient-reported experiences or beliefs.'
    },
    {
      question: 'Which documentation entry is most appropriate?',
      options: [
        'Patient is difficult',
        'Patient is attention-seeking',
        'Patient declined the morning medication and stated, "I feel nauseated after taking it."',
        'Patient is always non-compliant'
      ],
      answer: 2,
      explanation: 'This entry records the patien’ action and reported reason without adding a judgemental label.'
    },
    {
      question: 'How should an error in a paper clinical record commonly be corrected, subject to local policy?',
      options: [
        'Use correction fluid to hide the error',
        'Remove the original page',
        'Draw a single line through the error, preserve readability, and document the correction',
        'Rewrite the entire record without identifying the correction'
      ],
      answer: 2,
      explanation: 'A transparent correction preserves the original information and provides a traceable record of the amendment.'
    },
    {
      question: 'Which statement about informed consent is correct?',
      options: [
        'A signature alone always proves valid consent',
        'Consent is only an administrative process',
        'Consent is an ongoing process involving information, understanding, and voluntary choice',
        'Patients cannot withdraw consent after signing a form'
      ],
      answer: 2,
      explanation: 'Informed consent is an ongoing communication and decision-making process. A signature alone does not establish that the patient understood or freely agreed.'
    },
    {
      question: 'Which of the following is NOT one of the four commonly taught elements of valid informed consent?',
      options: [
        'Decision-making capacity',
        'Adequate disclosure',
        'Understanding',
        'Hospital profitability'
      ],
      answer: 3,
      explanation: 'The four elements are capacity, disclosure, understanding, and voluntariness.'
    },
    {
      question: 'A patient can understand and consent to a blood test but cannot understand a complex surgical decision. This illustrates that capacity is:',
      options: [
        'Always permanent',
        'Specific to the decision and time',
        'Determined only by age',
        'The same as physical strength'
      ],
      answer: 1,
      explanation: 'Decision-making capacity is assessed in relation to the particular decision and the perso’ abilities at the relevant time.'
    },
    {
      question: 'Which of the following is the best example of the teach-back method?',
      options: [
        'Asking the patient to sign the consent form immediately',
        'Asking the patient to explain the treatment instructions in their own words',
        'Giving the patient a longer medical pamphlet',
        'Asking the family to make every decision'
      ],
      answer: 1,
      explanation: 'Teach-back checks whether the clinician has communicated information in a way the patient can understand.'
    },
    {
      question: 'Which ethical principle refers to respecting a patien’ right to make informed decisions?',
      options: [
        'Justice',
        'Fidelity',
        'Autonomy',
        'Non-maleficence'
      ],
      answer: 2,
      explanation: 'Autonomy concerns respecting a perso’ right to make informed decisions about their own healthcare.'
    },
    {
      question: 'HIPAA primarily applies to which country?',
      options: [
        'India',
        'United States',
        'United Kingdom',
        'All countries equally'
      ],
      answer: 1,
      explanation: 'HIPAA is United States federal legislation. Other countries have their own privacy and healthcare confidentiality requirements.'
    },
    {
      question: 'What does TPO stand for in the HIPAA framework?',
      options: [
        'Treatment, Payment, and Healthcare Operations',
        'Therapy, Prescription, and Observation',
        'Testing, Procedures, and Outcomes',
        'Treatment, Privacy, and Organisation'
      ],
      answer: 0,
      explanation: 'TPO refers to Treatment, Payment, and Healthcare Operations, which are recognised purposes for certain uses and disclosures under HIPAA.'
    },
    {
      question: 'Which information belongs in the Subjective section of a SOAP note?',
      options: [
        'Blood pressure reading',
        'Laboratory potassium result',
        'Patient reports a persistent dry cough',
        'Clinician observes clear lung sounds'
      ],
      answer: 2,
      explanation: 'Subjective information records symptoms and experiences reported by the patient.'
    },
    {
      question: 'What does the Assessment section of a SOAP note contain?',
      options: [
        'Only the patien’ direct quotations',
        'Only laboratory results',
        'The clinician’s synthesis and interpretation of available findings',
        'Only the discharge appointment date'
      ],
      answer: 2,
      explanation: 'Assessment combines relevant subjective and objective information to form a clinical interpretation, working diagnosis, or problem list.'
    },
    {
      question: 'Which item is especially important in a discharge summary?',
      options: [
        'The clinician’s personal opinion of the patient',
        'Medication reconciliation and clear follow-up instructions',
        'Unrelated details about other patients',
        'Only the patien’ hospital registration number'
      ],
      answer: 1,
      explanation: 'Medication reconciliation and clear follow-up instructions help prevent errors and support safe transitions from hospital to home or another care setting.'
    }
  ]
};

export const lessons = [clinicalDocumentationEthicsLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default clinicalDocumentationEthicsLesson;