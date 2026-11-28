const healthMotivationAndBehaviorChange = {
  id: 'health-motivation-and-behavior-change',
  isNew: true,
  isLatest: false,
  badge: 'New Lesson',
  dateAdded: '2026-11-28',
  addedOrder: 21,
  categoryId: 'healthcare_psychology',
  topic: 'Health Motivation and Behaviour Change',
  title: 'Psychology of Health Motivation: From Intention to Action',
  subtitle:
    'Master five core psychological models explaining health motivation, self-efficacy, fear appeals, and how to bridge the intention–behaviour gap',
  level: 'Intermediate',
  time: '20–25 min',
  description:
    'Why do patients fail to follow treatment plans even when they know the risks? Explore how basic human needs, intrinsic motivation, self-efficacy, threat appraisal, and if–then action planning drive real-world clinical behaviour change.',

  video: {
    youtubeId: 'f20VY-rPXBU',
    title: 'Psychology of Health Motivation: Understanding Behaviour Change'
  },

  steps: [
    {
      title: '1. Foundations of Health Motivation',
      description:
        'See how physiological, safety, and social needs determine whether a patient can prioritise health.'
    },
    {
      title: '2. Finding Intrinsic Drive (SDT)',
      description:
        'Learn how Autonomy, Competence, and Relatedness transform forced compliance into lasting motivation.'
    },
    {
      title: '3. Building Self-Efficacy',
      description:
        'Discover Bandura’s four confidence-building pillars that help patients initiate habits and recover from setbacks.'
    },
    {
      title: '4. Fear & Protection Motivation',
      description:
        'Understand when health warnings motivate protective action—and when fear backfires into denial.'
    },
    {
      title: '5. Bridging the Intention–Behaviour Gap',
      description:
        'Apply HAPA phases and Gollwitzer’s If–Then implementation intentions to turn plans into daily habits.'
    }
  ],

  frameworks: [
    {
      title: 'Maslow’s Hierarchy of Needs',
      description:
        'Explains why unmet survival, financial, or safety needs often block a patient from focusing on preventive healthcare.',
      points: [
        'Physiological needs: Food, water, sleep, and shelter.',
        'Safety needs: Financial stability, safe housing, and healthcare access.',
        'Love and belonging: Family support, relationships, and community.',
        'Esteem needs: Self-confidence, independence, and recognition.',
        'Self-actualisation: Personal growth and long-term life goals.'
      ]
    },
    {
      title: 'Self-Determination Theory (SDT)',
      description:
        'Deci and Ryan’s framework showing that sustainable health habits depend on satisfying three psychological needs.',
      points: [
        'Autonomy: Feeling the health choice is self-directed, not forced.',
        'Competence: Having the practical skills and confidence to execute the task.',
        'Relatedness: Feeling respected, heard, and supported by clinicians and family.'
      ]
    },
    {
      title: 'Bandura’s Self-Efficacy Theory',
      description:
        'Task-specific confidence in one’s ability to execute a health behaviour—built through four key sources.',
      points: [
        'Mastery experiences: Direct success through guided practice (strongest source).',
        'Vicarious experiences: Watching peers or role models succeed.',
        'Verbal persuasion: Credible encouragement and specific feedback.',
        'Physiological & emotional states: Interpreting bodily cues (e.g., normal heart rate vs. panic).'
      ]
    },
    {
      title: 'Protection Motivation Theory (PMT)',
      description:
        'Ronald Rogers’ model explaining how people weigh health threats against their ability to cope.',
      points: [
        'Threat appraisal: Perceived severity + perceived personal vulnerability.',
        'Coping appraisal: Response efficacy + self-efficacy minus response costs.',
        'Adaptive response: Adopting protective action (high threat + high coping).',
        'Maladaptive response: Denial or avoidance (high threat + low coping).'
      ]
    },
    {
      title: 'Health Action Process Approach (HAPA)',
      description:
        'Ralph Schwarzer’s two-stage bridge connecting intention formation to real-world execution.',
      points: [
        'Motivational phase: Risk perception, outcome expectancies, and action self-efficacy.',
        'Volitional phase: Translating intention into action and maintaining it.',
        'Action planning: Defining exact what, when, where, and how.',
        'Coping planning: Pre-planning solutions for predictable barriers.',
        'Action control & recovery: Self-monitoring and bouncing back after lapses.'
      ]
    },
    {
      title: 'Implementation Intentions',
      description:
        'Peter Gollwitzer’s If–Then planning tool that automates behaviour by linking a daily cue to a specific action.',
      points: [
        'Identify a reliable daily situational cue.',
        'Define the exact target health action.',
        'Formulate an explicit "If [Cue], then I will [Action]" rule.',
        'Repeat consistently until the cue triggers the habit automatically.'
      ]
    }
  ],

  sections: [
    {
      id: 'introduction',
      heading: '1. Introduction: Why Knowing Is Not Enough',
      content: `
In clinical practice, knowledge rarely equals action. Patients routinely understand what harms or helps their health yet struggle to stay consistent:

- Knowing regular exercise prevents cardiovascular disease, yet remaining sedentary.
- Understanding balanced nutrition, yet defaulting to ultra-processed meals.
- Knowing prescribed antihypertensives prevent stroke, yet skipping daily doses.
- Recognising the value of cancer screening, yet postponing appointments indefinitely.

Why does this disconnect happen? Health behaviour is shaped by a dynamic interplay of psychological, social, and environmental forces:

- Quality of motivation (internal desire vs. external pressure).
- Task-specific confidence and technical skill.
- Emotional reactions such as fear, overwhelm, or denial.
- Social support, finances, and living conditions.
- Environmental cues and daily routines.

💡 CORE PRINCIPLE: Information alone does not change behaviour. Lasting change requires motivation, confidence, opportunity, and a concrete plan of action.
      `
    },
    {
      id: 'maslow',
      heading: '2. Maslow’s Hierarchy of Needs: Foundations of Health Motivation',
      content: `
Proposed by Abraham Maslow in the 1940s, this pyramid illustrates how foundational human needs shape what a person can prioritise at any given moment.

🔺 THE FIVE LEVELS OF HUMAN NEEDS:

- 1. Physiological Needs: Basic survival essentials—food, clean water, sleep, breathing, and shelter.
- 2. Safety Needs: Physical security, stable housing, financial stability, and reliable access to healthcare.
- 3. Love & Belonging: Supportive family bonds, friendships, and community connection.
- 4. Esteem Needs: Self-respect, independence, personal achievement, and recognition.
- 5. Self-Actualisation: Fulfilling personal potential and pursuing meaningful long-term goals.

🩺 CLINICAL CASE SPOTLIGHT: Social Determinants of Health
Imagine a patient with Type 2 Diabetes who repeatedly misses follow-ups and eats cheap, high-carbohydrate foods. Before labelling them "non-compliant," examine their baseline needs:

- Food insecurity or inability to afford fresh produce.
- Unstable shift work or housing stress.
- Lack of family support or childcare.

When physiological and safety needs are threatened, preventive health drops to the bottom of a patient's priority list. Effective care addresses practical barriers alongside medical advice.

⚠️ EXAM NOTE: Maslow’s hierarchy is a flexible clinical guide, not a rigid ladder—people often pursue multiple needs simultaneously across different cultures.
      `
    },
    {
      id: 'self-determination',
      heading: '3. Self-Determination Theory: Finding Your Inner Drive',
      content: `
Developed by Edward Deci and Richard Ryan, Self-Determination Theory (SDT) focuses on the quality of motivation rather than just its quantity.

⚖️ EXTRINSIC VS. INTRINSIC MOTIVATION:

- Extrinsic Motivation (External Pressure): Acting to earn rewards, please a doctor, or avoid criticism. Useful for starting a habit, but fades quickly once supervision stops.
- Intrinsic Motivation (Inner Enjoyment): Acting because the activity feels inherently rewarding—such as walking outdoors because it relieves stress.
- Autonomous Extrinsic Motivation (The Clinical Sweet Spot): A patient may not "enjoy" taking daily insulin, but personally values staying healthy for their children—making the habit self-endorsed and durable.

🔑 THE 3 PSYCHOLOGICAL NEEDS IN SDT (Memory Hook: A-C-R):

- Autonomy (Choice & Control): Feeling ownership over decisions. Example: Co-designing a realistic walking schedule with the patient rather than issuing strict orders.
- Competence (Skill & Mastery): Feeling capable of succeeding. Example: Teaching proper inhaler technique and letting the patient demonstrate it back.
- Relatedness (Trust & Connection): Feeling genuinely heard and respected by the clinician without judgment.

🩺 CLINICAL TAKEAWAY: Shift from telling patients what they "must" do to helping them connect treatment with their own personal values.
      `
    },
    {
      id: 'self-efficacy',
      heading: '4. Bandura’s Social Cognitive Theory and Self-Efficacy',
      content: `
Albert Bandura defined self-efficacy as a person’s belief in their capability to execute a specific behaviour under challenging conditions.

Crucially, self-efficacy is task-specific: a patient may feel highly confident taking oral tablets yet completely overwhelmed by checking blood glucose or using an inhaler. High self-efficacy determines whether a patient starts a habit, how much effort they invest, and whether they bounce back after a slip.

🏗️ BANDURA’S 4 SOURCES OF SELF-EFFICACY:

- 1. Mastery Experiences (Strongest Source): Direct personal success. Example: An asthma patient successfully uses a spacer device in front of a nurse and feels immediate confidence.
- 2. Vicarious Experiences (Role Modelling): Watching someone similar succeed. Example: A newly diagnosed diabetic watches a peer demonstrate painless insulin pen injection.
- 3. Verbal Persuasion (Credible Coaching): Specific, realistic encouragement from a trusted clinician ("Your inhaler technique was spot-on today").
- 4. Physiological & Emotional States: Helping patients reinterpret normal bodily sensations—such as explaining that a faster heartbeat during brisk walking is normal exertion, not danger.

💡 CLINICAL INSIGHT: Self-efficacy is one of the strongest predictors of adherence, though it still works alongside financial access, social support, and illness severity.
      `
    },
    {
      id: 'protection-motivation',
      heading: '5. Protection Motivation Theory: The Role of Fear',
      content: `
Ronald Rogers’ Protection Motivation Theory (PMT) explains how patients react when confronted with frightening health information—such as smoking warnings or diabetes complications.

When hearing a health warning, the brain runs two rapid evaluations:

🔍 1. THREAT APPRAISAL ("How bad is this for me?"):

- Perceived Severity: How serious are the consequences? (e.g., "Uncontrolled hypertension can cause a stroke.")
- Perceived Vulnerability: How likely is this to happen to me personally?

🛡️ 2. COPING APPRAISAL ("Can I actually stop it?"):

- Response Efficacy: Will the recommended action actually work? (e.g., "Quitting smoking genuinely lowers my heart attack risk.")
- Self-Efficacy: Do I have the ability to carry out this action?
- Response Costs: What money, time, side effects, or inconvenience will this cost me?

🚨 WHY FEAR CAMPAIGNS BACKFIRE:
High Threat + High Coping = Adaptive Action (Patient takes protective steps).
High Threat + Low Coping = Maladaptive Avoidance (Patient enters denial, ignores symptoms, or avoids clinic visits to escape anxiety).

🩺 CLINICAL TAKEAWAY: Never deliver scary risk statistics without immediately pairing them with simple, achievable steps the patient feels confident taking.
      `
    },
    {
      id: 'intention-behavior-gap',
      heading: '6. The Intention–Behaviour Gap',
      content: `
Roughly half of all health intentions never turn into action—a phenomenon known as the intention–behaviour gap. Intending to exercise, quit smoking, or book a screening often collapses when met with fatigue, busy schedules, or forgetting.

Ralph Schwarzer’s Health Action Process Approach (HAPA) bridges this gap by dividing behaviour change into two distinct phases:

🧠 PHASE 1: MOTIVATIONAL PHASE ("Deciding to Act")
The patient forms an intention driven by risk perception, expected benefits, and initial action self-efficacy.

⚡ PHASE 2: VOLITIONAL PHASE ("Making It Happen & Sticking to It")
Once intention is formed, four practical self-regulation skills keep the patient on track:

- 1. Action Planning: Specifying exact details—What, When, Where, and How ("I will walk for 20 minutes at 7:00 AM in the local park on Mon/Wed/Fri").
- 2. Coping Planning: Anticipating roadblocks in advance ("If it rains in the morning, I will do a 20-minute indoor routine instead").
- 3. Action Control: Self-monitoring progress using a habit tracker, pillbox, or glucose log.
- 4. Maintenance & Recovery Self-Efficacy: Confidence to persist through routine stress—and to restart immediately after missing a day instead of giving up completely.

🩺 CLINICAL TAKEAWAY: Good intentions fail without logistics. Help patients plan for bad days, not just ideal days.
      `
    },
    {
      id: 'implementation-intentions',
      heading: '7. Implementation Intentions: The Power of If–Then Planning',
      content: `
Developed by psychologist Peter Gollwitzer, implementation intentions eliminate willpower fatigue by pre-programming a specific response to a daily cue:

Formula: "IF [specific situation/cue occurs], THEN I will [perform exact target behaviour]."

📋 CLINICAL EXAMPLES OF IF–THEN PLANS:

- Medication Adherence: "If I finish brushing my teeth in the morning, then I will immediately take my prescribed morning tablet."
- Physical Activity: "If it is 7:00 AM on Monday, Wednesday, or Friday, then I will put on my walking shoes and step outside."
- Healthy Nutrition: "If I pack my work lunch each evening, then I will add one serving of vegetables first."
- Follow-Up Care: "If I receive a clinic SMS reminder, then I will confirm the appointment slot within 5 minutes."

🔗 HABIT STACKING & WHY IT WORKS:
Linking a new health action onto an automatic daily habit (habit stacking) delegates memory to the environment, reducing forgetfulness and decision fatigue.

⚠️ MEDICATION SAFETY NOTE: Habit stacking serves strictly as a memory cue—patients must always follow their clinician’s prescribed dosing intervals and food instructions.
      `
    },
    {
      id: 'integrated-clinical-application',
      heading: '8. Clinical Application: Combining the Five Theories',
      content: `
Let’s apply all five frameworks to a single patient: a 52-year-old newly diagnosed with Type 2 Diabetes who struggles with diet, walking, and daily medication.

- Step 1 — Assess Baseline Needs (Maslow): Check whether they can afford healthy groceries, glucose strips, and safe walking spaces.
- Step 2 — Foster Autonomous Motivation (SDT): Offer choices between two realistic meal swaps and let them pick their preferred exercise type.
- Step 3 — Build Practical Confidence (Self-Efficacy): Supervise their first glucometer reading in the clinic so they experience immediate mastery.
- Step 4 — Balance Risk with Solutions (PMT): Explain long-term glucose risks calmly while proving how small daily changes lower HbA1c.
- Step 5 — Map Logistics & Backups (HAPA): Co-create a weekly schedule plus a rainy-day indoor backup plan.
- Step 6 — Automate with Cues (Implementation Intentions): Set the rule: "If I finish breakfast at 8:00 AM, then I will take my prescribed morning dose."

🩺 CLINICAL SUMMARY: Combining these five lenses turns vague lifestyle advice into a personalised, step-by-step behavioural prescription.
      `
    },
    {
      id: 'comparison',
      heading: '9. Comparison of the Five Major Theories',
      content: `
Each model targets a specific bottleneck in the journey from awareness to lifelong habit:

- Maslow’s Hierarchy of Needs → Focus: Foundational Needs | Core Mechanism: Survival, safety, and social conditions must be supported before health becomes a priority.
- Self-Determination Theory (SDT) → Focus: Quality of Motivation | Core Mechanism: Autonomy, competence, and relatedness drive self-sustained motivation.
- Social Cognitive Theory → Focus: Personal Capability | Core Mechanism: Task-specific self-efficacy built through mastery, modelling, coaching, and emotional regulation.
- Protection Motivation Theory (PMT) → Focus: Response to Health Threats | Core Mechanism: Protective action requires both threat appraisal and strong coping appraisal.
- Health Action Process Approach (HAPA) → Focus: Bridging Intention to Action | Core Mechanism: Separates intention formation (motivational) from action/coping planning (volitional).

🔗 HOW THEY FIT TOGETHER:
Maslow clears environmental barriers → SDT builds inner drive → Self-Efficacy builds skill confidence → PMT channels risk constructively → HAPA & Implementation Intentions lock in daily execution.
      `
    },
    {
      id: 'summary',
      heading: '10. Summary and Key Takeaways',
      content: `
Sustainable health behaviour change happens when psychological insight meets practical daily structure:

- Maslow’s Hierarchy: Basic physiological, financial, and safety needs shape a patient’s capacity to prioritise health.
- Self-Determination Theory: Supporting autonomy, competence, and relatedness fosters durable, self-endorsed motivation.
- Bandura’s Self-Efficacy: Guided mastery experiences build the confidence needed to start and persist.
- Protection Motivation Theory: Fear appeals only work when paired with high response efficacy and achievable coping steps.
- HAPA & Implementation Intentions: Action planning, coping planning, and If–Then cues bridge the intention–behaviour gap.

🎯 FINAL TAKEAWAY: Knowing what is healthy is only the starting line—lasting change is built through confidence, supportive environments, and specific If–Then habits.
      `
    }
  ],

  keyPoints: [
    'Health behaviour is shaped by psychological, social, environmental, and practical factors—not knowledge alone.',
    'Maslow’s hierarchy highlights how physiological, safety, and social needs affect healthcare priorities.',
    'Self-Determination Theory (Deci & Ryan) centres on autonomy, competence, and relatedness.',
    'Autonomous extrinsic motivation can sustain behaviours that are not inherently fun (like taking medication).',
    'Bandura’s self-efficacy is task-specific confidence in one’s ability to execute a behaviour.',
    'Mastery experiences are the strongest of Bandura’s four sources of self-efficacy.',
    'Protection Motivation Theory weighs threat appraisal against coping appraisal.',
    'High threat without strong coping appraisal leads to denial and avoidance rather than healthy action.',
    'Ralph Schwarzer’s HAPA separates the motivational phase from the volitional (action) phase.',
    'Action planning specifies what, when, where, and how; coping planning prepares for obstacles.',
    'Peter Gollwitzer’s implementation intentions use "If [cue], then [action]" rules to bridge the intention–behaviour gap.'
  ],

  rapid: [
    {
      term: 'Health Motivation',
      definition: 'Psychological processes that drive the initiation and maintenance of health-related behaviours.'
    },
    {
      term: 'Maslow’s Hierarchy',
      definition: 'Five-tier framework of human needs from physiological survival to self-actualisation.'
    },
    {
      term: 'Self-Determination Theory',
      definition: 'Deci and Ryan’s model explaining motivation via autonomy, competence, and relatedness.'
    },
    {
      term: 'Intrinsic Motivation',
      definition: 'Performing an activity because it is inherently enjoyable or personally satisfying.'
    },
    {
      term: 'Extrinsic Motivation',
      definition: 'Performing an activity to gain an external reward or avoid external pressure.'
    },
    {
      term: 'Autonomy',
      definition: 'Experiencing personal choice and self-direction over one’s health decisions.'
    },
    {
      term: 'Competence',
      definition: 'Feeling skilled and capable of carrying out a required health task.'
    },
    {
      term: 'Relatedness',
      definition: 'Feeling respected, understood, and supported by clinicians and peers.'
    },
    {
      term: 'Self-Efficacy',
      definition: 'Bandura’s concept of task-specific belief in one’s ability to perform a behaviour.'
    },
    {
      term: 'Mastery Experience',
      definition: 'Building self-efficacy through direct, successful practice of a skill.'
    },
    {
      term: 'Vicarious Experience',
      definition: 'Gaining confidence by observing another person succeed at a task.'
    },
    {
      term: 'Verbal Persuasion',
      definition: 'Credible encouragement and constructive feedback that strengthen confidence.'
    },
    {
      term: 'Protection Motivation Theory',
      definition: 'Ronald Rogers’ model balancing threat appraisal against coping appraisal.'
    },
    {
      term: 'Threat Appraisal',
      definition: 'Evaluating perceived severity and personal vulnerability to a health risk.'
    },
    {
      term: 'Coping Appraisal',
      definition: 'Evaluating response efficacy, self-efficacy, and response costs of protective action.'
    },
    {
      term: 'HAPA',
      definition: 'Health Action Process Approach (Ralph Schwarzer) linking motivation to volitional execution.'
    },
    {
      term: 'Action Planning',
      definition: 'Defining the exact what, when, where, and how of an intended health behaviour.'
    },
    {
      term: 'Coping Planning',
      definition: 'Anticipating barriers in advance and pre-deciding how to overcome them.'
    },
    {
      term: 'Implementation Intention',
      definition: 'Peter Gollwitzer’s If–Then plan connecting an environmental cue to a specific action.'
    },
    {
      term: 'Intention–Behaviour Gap',
      definition: 'The disconnect between intending to adopt a healthy habit and actually doing it.'
    },
    {
      term: 'Habit Stacking',
      definition: 'Anchoring a new health behaviour directly onto an existing daily routine.'
    }
  ],

  animation: 'health-motivation-and-behavior-change',

  quiz: [
    {
      question: 'Who proposed the hierarchy of needs?',
      options: ['Albert Bandura', 'Abraham Maslow', 'Edward Deci', 'Ralph Schwarzer'],
      answer: 1,
      explanation: 'Abraham Maslow proposed the five-tier hierarchy of needs in the 1940s.'
    },
    {
      question: 'Which of the following represents a physiological need?',
      options: ['Recognition', 'Self-esteem', 'Food and water', 'Social belonging'],
      answer: 2,
      explanation: 'Food, water, sleep, and shelter are foundational physiological requirements.'
    },
    {
      question: 'Which statement about Maslow’s hierarchy is most accurate?',
      options: [
        'Every individual must satisfy each level completely before moving upward.',
        'It is a theoretical framework, and needs may overlap.',
        'It explains only biological motivation.',
        'It is a universally proven rigid sequence.'
      ],
      answer: 1,
      explanation: 'Maslow’s hierarchy is a guiding framework; people often pursue multiple needs simultaneously.'
    },
    {
      question: 'Self-Determination Theory was developed by:',
      options: ['Deci and Ryan', 'Lazarus and Folkman', 'Kobasa and Maddi', 'Beck and Ellis'],
      answer: 0,
      explanation: 'Edward Deci and Richard Ryan developed Self-Determination Theory.'
    },
    {
      question: 'Which three psychological needs are central to SDT?',
      options: [
        'Safety, food, and shelter',
        'Autonomy, competence, and relatedness',
        'Fear, threat, and vulnerability',
        'Control, commitment, and challenge'
      ],
      answer: 1,
      explanation: 'SDT identifies autonomy, competence, and relatedness as basic psychological needs.'
    },
    {
      question: 'A patient exercises because they genuinely enjoy walking outdoors. This is an example of:',
      options: ['Intrinsic motivation', 'External punishment', 'Fear appraisal', 'Response cost'],
      answer: 0,
      explanation: 'Intrinsic motivation involves performing an activity because it is inherently enjoyable.'
    },
    {
      question: 'What does autonomy mean in Self-Determination Theory?',
      options: [
        'Being forced to follow strict instructions',
        'Feeling that behaviour is personally chosen',
        'Receiving financial rewards',
        'Avoiding all social relationships'
      ],
      answer: 1,
      explanation: 'Autonomy refers to experiencing personal choice and ownership over one’s behaviour.'
    },
    {
      question: 'Self-efficacy is primarily associated with:',
      options: ['Abraham Maslow', 'Albert Bandura', 'Jon Kabat-Zinn', 'Edmund Jacobson'],
      answer: 1,
      explanation: 'Albert Bandura introduced self-efficacy within Social Cognitive Theory.'
    },
    {
      question: 'What does self-efficacy refer to?',
      options: [
        'Knowledge of every disease',
        'Belief in one’s ability to perform a specific behaviour',
        'Fear of medical treatment',
        'The availability of healthcare facilities'
      ],
      answer: 1,
      explanation: 'Self-efficacy is task-specific confidence in one’s ability to execute a particular action.'
    },
    {
      question: 'Which is an example of a mastery experience?',
      options: [
        'Watching television',
        'Successfully practising an inhaler technique',
        'Reading about a disease without practising',
        'Avoiding a difficult task'
      ],
      answer: 1,
      explanation: 'Mastery experiences build self-efficacy through direct, successful performance.'
    },
    {
      question: 'Observing another patient successfully use an insulin pen is an example of:',
      options: ['Vicarious experience', 'Response cost', 'Threat appraisal', 'Action control'],
      answer: 0,
      explanation: 'Vicarious experience builds confidence by observing peers succeed.'
    },
    {
      question: 'How many major sources of self-efficacy did Bandura describe?',
      options: ['Two', 'Three', 'Four', 'Six'],
      answer: 2,
      explanation: 'The four sources are mastery experiences, vicarious experiences, verbal persuasion, and physiological/emotional states.'
    },
    {
      question: 'Protection Motivation Theory is associated with:',
      options: ['Ronald Rogers', 'Abraham Maslow', 'Carl Rogers', 'Edmund Jacobson'],
      answer: 0,
      explanation: 'Ronald Rogers developed Protection Motivation Theory.'
    },
    {
      question: 'Which two processes are central to Protection Motivation Theory?',
      options: [
        'Primary and secondary appraisal',
        'Threat appraisal and coping appraisal',
        'Intrinsic and extrinsic motivation',
        'Action and recovery planning'
      ],
      answer: 1,
      explanation: 'PMT evaluates protective decisions through threat appraisal and coping appraisal.'
    },
    {
      question: 'Perceived severity refers to:',
      options: [
        'How serious a health threat is believed to be',
        'The cost of medical treatment',
        'Confidence in performing an action',
        'The number of available hospitals'
      ],
      answer: 0,
      explanation: 'Perceived severity reflects how serious an individual believes a health threat is.'
    },
    {
      question: 'Which of the following is part of coping appraisal in PMT?',
      options: ['Perceived severity', 'Perceived vulnerability', 'Response efficacy', 'Social belonging'],
      answer: 2,
      explanation: 'Coping appraisal evaluates response efficacy, self-efficacy, and response costs.'
    },
    {
      question: 'Why may fear-based health messages fail?',
      options: [
        'Fear always produces positive behaviour.',
        'People never understand health risks.',
        'A serious threat without achievable coping options may produce avoidance.',
        'Fear has no relationship with health behaviour.'
      ],
      answer: 2,
      explanation: 'High threat paired with low coping confidence often triggers denial or avoidance.'
    },
    {
      question: 'HAPA stands for:',
      options: [
        'Health Action Process Approach',
        'Human Adaptation and Psychological Assessment',
        'Health Appraisal and Prevention Activity',
        'Human Action Planning Analysis'
      ],
      answer: 0,
      explanation: 'HAPA stands for Health Action Process Approach.'
    },
    {
      question: 'Who developed the Health Action Process Approach?',
      options: ['Peter Gollwitzer', 'Ralph Schwarzer', 'Edward Deci', 'Ronald Rogers'],
      answer: 1,
      explanation: 'Ralph Schwarzer developed the Health Action Process Approach.'
    },
    {
      question: 'Which two broad phases are described in HAPA?',
      options: [
        'Threat and safety',
        'Intrinsic and extrinsic',
        'Motivational and volitional',
        'Primary and secondary'
      ],
      answer: 2,
      explanation: 'HAPA separates the motivational phase (forming intention) from the volitional phase (acting and maintaining).'
    },
    {
      question: 'Action planning answers which questions?',
      options: [
        'Why am I afraid?',
        'What, when, where, and how will I act?',
        'Who is responsible for the disease?',
        'What is the severity of the illness?'
      ],
      answer: 1,
      explanation: 'Action planning specifies the exact practical details of the intended behaviour.'
    },
    {
      question: 'What is coping planning?',
      options: [
        'Avoiding all difficult situations',
        'Anticipating barriers and preparing responses',
        'Increasing fear of disease',
        'Measuring intelligence'
      ],
      answer: 1,
      explanation: 'Coping planning prepares specific backup responses for predictable obstacles.'
    },
    {
      question: 'Implementation intentions are associated with:',
      options: ['Peter Gollwitzer', 'Abraham Maslow', 'Suzanne Kobasa', 'Richard Lazarus'],
      answer: 0,
      explanation: 'Peter Gollwitzer developed implementation intentions.'
    },
    {
      question: 'Which is an example of an implementation intention?',
      options: [
        'I should become healthier someday.',
        'Exercise is important.',
        'If I finish breakfast, then I will follow my prescribed morning medication routine.',
        'I know that medication works.'
      ],
      answer: 2,
      explanation: 'An implementation intention links a specific situational cue to a planned action using an If–Then format.'
    },
    {
      question: 'What is the intention–behaviour gap?',
      options: [
        'The difference between knowledge and intelligence',
        'The difference between intending to act and actually acting',
        'The difference between two medications',
        'The difference between primary and secondary appraisal'
      ],
      answer: 1,
      explanation: 'The intention–behaviour gap describes why good intentions frequently fail to translate into action.'
    }
  ]
};

export const lessons = [healthMotivationAndBehaviorChange];

export const topic = {
  id: 'health-motivation-and-behavior-change',
  title: 'Health Motivation and Behaviour Change'
};

export default healthMotivationAndBehaviorChange;