// PersonalityAndHealth.js

export const personalityAndHealthLesson = {
  id: 'personality-and-health',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-14',
  addedOrder: 16,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'Personality and Health: From Traits to Person-Centred Care',
  subtitle: 'Understanding How Personality, Health Beliefs, and the Clinical Relationship May Shape Care',
  level: 'Beginner',
  time: '18–22 min',
  description:
    'Explore how personality traits and health-related beliefs may influence symptom reporting, treatment engagement, stress, and the clinical relationship. Learn about the Big Five, health locus of control, traditional Type A–D behavior patterns, and Carl Rogers’ person-centred approach.',
  video: {
    youtubeId: 'ILhLRadFsTk',
    title: 'Personality and Health: From Traits to Person-Centred Care'
  },

  personalitySteps: [
    {
      title: 'Recognize Personality in Clinical Care',
      description:
        'Understand personality as a pattern of thinking, feeling, and behaving that may influence a person’s experience of illness and care.'
    },
    {
      title: 'Explore the Big Five Traits',
      description:
        'Review openness, conscientiousness, extraversion, agreeableness, and neuroticism.'
    },
    {
      title: 'Understand Health Locus of Control',
      description:
        'Examine beliefs about personal control, powerful others, and chance in relation to health.'
    },
    {
      title: 'Review Type A, B, C, and D Patterns',
      description:
        'Learn the traditional descriptions of these behavior patterns and the limits of using them to predict health outcomes.'
    },
    {
      title: 'Connect Personality, Stress, and Health',
      description:
        'Consider how emotional responses, coping, and social behavior may relate to health and care engagement.'
    },
    {
      title: 'Apply Person-Centred Care',
      description:
        'Use genuineness, unconditional positive regard, and empathy to build a psychologically safer clinical relationship.'
    },
    {
      title: 'Support Shared Treatment Decisions',
      description:
        'Explore how respectful communication can help patients discuss concerns, preferences, and practical barriers.'
    },
    {
      title: 'Bring the Concepts Together',
      description:
        'Apply personality-informed, nonjudgmental care without stereotyping or making assumptions about an individual.'
    }
  ],

  frameworks: [
    {
      name: 'BIG-FIVE-OCEAN',
      items: [
        { init: 'O', label: 'Openness: interest in ideas, novelty, and new experiences' },
        { init: 'C', label: 'Conscientiousness: organization, dependability, and self-regulation' },
        { init: 'E', label: 'Extraversion: sociability and engagement with others' },
        { init: 'A', label: 'Agreeableness: cooperation, trust, and consideration of others' },
        { init: 'N', label: 'Neuroticism: tendency to experience negative emotions and distress' }
      ]
    },
    {
      name: 'HEALTH-LOCUS-OF-CONTROL',
      items: [
        { init: 'I', label: 'Internal: health outcomes are influenced by one’s own actions' },
        { init: 'P', label: 'Powerful others: health outcomes depend on clinicians or other people' },
        { init: 'C', label: 'Chance: health outcomes are influenced by luck or fate' }
      ]
    },
    {
      name: 'PERSONALITY-IN-CLINICAL-CARE',
      items: [
        { init: 'S', label: 'Symptom appraisal: how a person notices and interprets symptoms' },
        { init: 'R', label: 'Reporting: what concerns and experiences the person shares' },
        { init: 'E', label: 'Engagement: how the person participates in care' },
        { init: 'T', label: 'Therapeutic relationship: how trust and communication develop' }
      ]
    },
    {
      name: 'ROGERS-CORE-CONDITIONS',
      items: [
        { init: 'G', label: 'Genuineness: communicate honestly and authentically' },
        { init: 'U', label: 'Unconditional positive regard: respect the person without judgment' },
        { init: 'E', label: 'Empathy: seek to understand the person’s experience from their perspective' }
      ]
    },
    {
      name: 'PERSON-CENTRED-CARE',
      items: [
        { init: 'L', label: 'Listen to the patient’s concerns and priorities' },
        { init: 'U', label: 'Understand the person’s context, values, and preferences' },
        { init: 'C', label: 'Collaborate on realistic care decisions' },
        { init: 'R', label: 'Review understanding, concerns, and next steps' }
      ]
    }
  ],

  sections: [
    {
      id: 'personality-in-clinical-care',
      heading: '1. Personality as a Clinical Factor',
      content: `
Clinical care is not only about selecting a medication or procedure. It also involves understanding the person receiving care.

Personality refers to relatively enduring patterns in how a person thinks, feels, and behaves. These patterns may influence how someone notices and interprets symptoms, what information they share, how they respond to recommendations, and how they relate to a clinician.

Personality does not determine a person’s behavior or treatment outcome. A person’s response is also shaped by the illness itself, previous experiences, culture, access to care, current stress, and the clinical relationship.

Two people with the same diagnosis may therefore have different concerns, preferences, and ways of engaging with treatment.
`
    },
    {
      id: 'big-five-overview',
      heading: '2. The Big Five Personality Traits',
      content: `
The Big Five, often remembered through the acronym OCEAN, is a widely used framework for describing personality across five broad dimensions:

- Openness: curiosity, imagination, and interest in new experiences.
- Conscientiousness: organization, dependability, and self-regulation.
- Extraversion: sociability, activity, and engagement with others.
- Agreeableness: cooperation, consideration, and willingness to maintain harmony.
- Neuroticism: a tendency to experience negative emotions such as worry or distress.

These are dimensions, not fixed boxes. People can show different levels of each trait, and the traits do not by themselves diagnose a mental or physical health condition.
`
    },
    {
      id: 'conscientiousness-and-care',
      heading: '3. Conscientiousness and Treatment Routines',
      content: `
Conscientiousness includes tendencies such as organization, planning, persistence, and dependability. These characteristics may make it easier for some people to maintain routines, remember appointments, or follow a long-term plan.

However, treatment adherence is not explained by personality alone. Cost, side effects, access, health literacy, regimen complexity, and the fit between treatment and daily life can all affect whether a person can follow a recommendation.

A patient who struggles with a complex regimen may need practical support or a simpler plan where clinically appropriate—not a judgment about their character.
`
    },
    {
      id: 'agreeableness-and-communication',
      heading: '4. Agreeableness and Honest Communication',
      content: `
Agreeableness includes tendencies toward cooperation and maintaining positive relationships. In a clinical setting, a highly agreeable patient may be eager to preserve a good relationship with the clinician.

In some circumstances, a patient may hesitate to disagree, ask questions, or report a concern because they do not want to appear difficult or disappoint the clinician. This is one reason clinicians should actively invite questions and make it clear that reporting side effects or uncertainty is welcome.

Do not assume that a patient who appears agreeable is withholding information. Ask open, neutral questions and provide a respectful opportunity to speak honestly.
`
    },
    {
      id: 'openness-and-neuroticism',
      heading: '5. Openness and Neuroticism',
      content: `
Openness is associated with curiosity and interest in new ideas or experiences. A person higher in openness may be interested in learning about different care options, but openness does not mean that someone will automatically seek out new treatments or reject established ones.

Neuroticism describes a tendency to experience negative emotions, including worry or distress. In a health context, some people who are more prone to worry may pay close attention to bodily sensations or feel especially concerned about possible side effects.

Clinicians should take symptoms and medication concerns seriously regardless of personality. A patient’s report should be assessed on its clinical merits rather than dismissed as exaggeration or anxiety.
`
    },
    {
      id: 'health-locus-of-control',
      heading: '6. Health Locus of Control',
      content: `
Health locus of control concerns a person’s beliefs about what influences their health outcomes. It is often discussed through three orientations:

Internal locus of control: the person believes their own actions can influence their health.

Powerful-others locus of control: the person believes that clinicians or other influential people have a major role in determining health outcomes.

Chance locus of control: the person believes that luck, fate, or chance plays a major role.

These orientations are not mutually exclusive. A person may believe that their own actions, professional care, and chance all matter.

A belief in personal control may support active participation, but it should not be used to imply that patients are responsible for every outcome. A belief in clinicians’ expertise can support collaboration, while a strong belief in chance may call for a respectful discussion of what treatment can and cannot influence.
`
    },
    {
      id: 'locus-of-control-in-practice',
      heading: '7. Applying Locus of Control Without Stereotyping',
      content: `
A patient who relies heavily on clinicians may follow instructions during an appointment but find it difficult to maintain the plan independently at home. Another patient may feel that outcomes are largely determined by fate and may be unsure whether their actions matter.

These are possibilities to explore, not assumptions to make. Ask the patient how they understand the condition, what they believe treatment can do, and what role they feel able to play.

Care can then support appropriate participation: explain the purpose of the plan, invite questions, agree on realistic tasks, and identify support for carrying them out.
`
    },
    {
      id: 'type-a-and-type-b',
      heading: '8. Traditional Type A and Type B Behavior Patterns',
      content: `
The traditional Type A behavior pattern describes tendencies such as competitiveness, time urgency, and—in some descriptions—hostility. Type B is commonly described as more relaxed and less time-urgent.

These labels are historical behavior-pattern concepts, not formal personality diagnoses. They should not be used to predict an individual’s health or to label a patient as inherently dangerous or safe.

Research on Type A behavior and cardiovascular health has particularly highlighted hostility and related patterns as possible risk-related factors. The relationship is complex, and it is not accurate to claim that a Type A label by itself causes heart disease or reliably predicts an individual outcome.
`
    },
    {
      id: 'type-c-and-type-d',
      heading: '9. Traditional Type C and Type D Patterns',
      content: `
Type C is sometimes described in popular accounts as conflict-avoiding or as a pattern of suppressing anger. This description is not a universally accepted clinical personality category, and it should not be used to infer that a person’s emotional style causes a particular disease.

Type D, or “distressed” personality, is a research construct involving two broad tendencies: negative affectivity, such as frequent worry or low mood, and social inhibition, such as holding back from expressing feelings or interacting socially.

Some studies have examined associations between Type D characteristics and outcomes in people with cardiovascular disease. Findings vary across populations and studies. A Type D score is not a diagnosis, and it should not be presented as a fixed multiplier of a person’s risk or as proof that they will avoid rehabilitation.
`
    },
    {
      id: 'personality-stress-and-health',
      heading: '10. Personality, Stress, and Health',
      content: `
Personality may influence how a person appraises stressful events, seeks support, communicates distress, or uses coping strategies. These responses may interact with health behaviors and the experience of illness.

For example, a person who feels uncomfortable expressing disagreement may not immediately tell a clinician that a treatment is difficult to follow. A person who experiences frequent worry may need clear explanations and an opportunity to discuss concerns.

The practical response is to understand the person’s experience and context. Avoid assuming that a personality trait directly causes a chronic illness or determines how someone will cope.
`
    },
    {
      id: 'person-centred-care',
      heading: '11. Person-Centred Care: The Rogers Approach',
      content: `
Carl Rogers’ person-centred approach emphasizes a relationship in which a person feels respected and understood. In healthcare, this approach can help create a setting where patients feel safer discussing concerns, preferences, and difficulties.

Rogers described three core conditions:

1. Genuineness or congruence: the clinician communicates authentically and honestly.
2. Unconditional positive regard: the clinician respects the person without reducing them to a judgment about their behavior.
3. Empathy: the clinician seeks to understand the person’s experience from their perspective.

These conditions do not mean agreeing with every belief or avoiding necessary clinical boundaries. They mean treating the patient with respect while communicating clearly and working together on care.
`
    },
    {
      id: 'empathy-and-professional-boundaries',
      heading: '12. Empathy With Professional Boundaries',
      content: `
Empathy means trying to understand a patient’s emotional experience from their point of view. It does not require the clinician to claim that they feel exactly what the patient feels.

A clinician can acknowledge distress, ask what matters most to the patient, and respond with compassion while maintaining professional boundaries.

For example: “It sounds as though the side effects have made this treatment difficult. Can you tell me which part has been hardest?” This invites the patient to explain their experience without blame.
`
    },
    {
      id: 'supporting-treatment-engagement',
      heading: '13. From Psychological Safety to Shared Care',
      content: `
When patients feel heard and respected, they may find it easier to disclose concerns and participate in decisions. Psychological safety can support communication, but it does not guarantee adherence or a particular medical outcome.

A person-centred approach can include:
- Asking about the patient’s priorities and understanding.
- Inviting questions and concerns about treatment.
- Discussing side effects and practical barriers without judgment.
- Explaining options and uncertainties clearly.
- Making decisions collaboratively where possible.
- Checking that the plan is realistic for the patient’s circumstances.

The aim is not to “break down” a patient’s defenses. It is to build a respectful relationship in which the patient can participate openly in care.
`
    },
    {
      id: 'integrated-clinical-approach',
      heading: '14. Bringing Personality-Informed Care Together',
      content: `
Personality frameworks can help clinicians think about different communication preferences and possible support needs. They should never replace listening to the individual or assessing the clinical situation.

A useful sequence is:
1. Ask how the patient understands their condition and treatment.
2. Listen for concerns, preferences, and practical difficulties.
3. Avoid interpreting behavior through a personality label alone.
4. Respond with genuineness, respect, and empathy.
5. Agree on a care plan that is clinically appropriate and realistic.
6. Invite the patient to return with questions or concerns.

Good care combines medical evidence with attention to the person receiving it. The prescription matters, and so does the quality of the clinical relationship in which that prescription is explained and managed.
`
    }
  ],

  keyPoints: [
    'Personality refers to relatively enduring patterns of thinking, feeling, and behaving.',
    'Personality may influence symptom appraisal, communication, treatment engagement, and the clinical relationship, but it does not determine outcomes.',
    'The Big Five framework includes openness, conscientiousness, extraversion, agreeableness, and neuroticism.',
    'Conscientiousness may support organization and routine, but adherence is also affected by practical and clinical barriers.',
    'A highly agreeable patient may sometimes hesitate to raise concerns; clinicians should actively invite honest feedback.',
    'Neuroticism describes a tendency toward negative emotional experiences and should not be used to dismiss symptoms.',
    'Health locus of control concerns beliefs about the influence of personal actions, powerful others, and chance.',
    'Internal, powerful-others, and chance orientations can coexist within the same person.',
    'Type A and Type B are historical behavior-pattern labels, not formal diagnoses.',
    'Type C is not a universally accepted clinical personality category and should not be used to infer disease causation.',
    'Type D is a research construct involving negative affectivity and social inhibition; it is not a diagnosis or a fixed risk multiplier.',
    'Personality may interact with stress and coping, but it does not by itself establish the cause of a chronic illness.',
    'Rogers’ core conditions are genuineness, unconditional positive regard, and empathy.',
    'Empathy means seeking to understand the patient’s perspective while maintaining professional boundaries.',
    'Person-centred care invites concerns and supports shared decisions rather than attempting to overcome a patient’s “defenses.”',
    'Personality frameworks should guide curiosity, not replace individualized assessment.'
  ],

  rapid: [
    { term: 'Personality', definition: 'Relatively enduring patterns of thinking, feeling, and behaving.' },
    { term: 'Big Five / OCEAN', definition: 'Openness, conscientiousness, extraversion, agreeableness, and neuroticism.' },
    { term: 'Conscientiousness', definition: 'A trait involving organization, dependability, and self-regulation.' },
    { term: 'Neuroticism', definition: 'A tendency to experience negative emotions such as worry or distress.' },
    { term: 'Health locus of control', definition: 'Beliefs about what influences health outcomes.' },
    { term: 'Internal locus of control', definition: 'The belief that one’s own actions can influence health.' },
    { term: 'Powerful-others locus of control', definition: 'The belief that clinicians or other people strongly influence health outcomes.' },
    { term: 'Chance locus of control', definition: 'The belief that luck or fate strongly influences health outcomes.' },
    { term: 'Type A pattern', definition: 'A historical pattern described through traits such as competitiveness and time urgency.' },
    { term: 'Type D personality', definition: 'A research construct involving negative affectivity and social inhibition.' },
    { term: 'Genuineness', definition: 'Authentic and honest communication in the clinical relationship.' },
    { term: 'Unconditional positive regard', definition: 'Respecting the person without reducing them to a judgment about their behavior.' },
    { term: 'Empathy', definition: 'Seeking to understand the patient’s experience from their perspective.' },
    { term: 'Person-centred care', definition: 'Care that respects the person’s experience, values, preferences, and participation.' }
  ],

  animation: 'personality-and-health',

  quiz: [
    {
      question: 'In clinical care, personality is best understood as:',
      options: [
        'A diagnosis that determines treatment outcome',
        'A relatively enduring pattern of thinking, feeling, and behaving',
        'A temporary response to one medication',
        'A measure of disease severity'
      ],
      answer: 1,
      explanation: 'Personality describes relatively enduring patterns, but it does not determine an individual’s medical outcome.'
    },
    {
      question: 'Which set correctly names the Big Five traits?',
      options: [
        'Openness, conscientiousness, extraversion, agreeableness, neuroticism',
        'Optimism, control, empathy, anxiety, novelty',
        'Openness, control, resilience, anxiety, sociability',
        'Conscientiousness, empathy, stress, cognition, neuroticism'
      ],
      answer: 0,
      explanation: 'The Big Five are commonly remembered using OCEAN.'
    },
    {
      question: 'Which statement about conscientiousness and treatment adherence is most accurate?',
      options: [
        'Conscientiousness alone determines adherence',
        'Conscientiousness may support routines, but practical and clinical barriers also matter',
        'People with lower conscientiousness cannot follow treatment plans',
        'Adherence is unrelated to a person’s circumstances'
      ],
      answer: 1,
      explanation: 'Organization may help, but adherence is also shaped by access, side effects, cost, complexity, and other factors.'
    },
    {
      question: 'Why should clinicians invite agreeable patients to share concerns?',
      options: [
        'Agreeableness proves that the patient is hiding symptoms',
        'Some patients may hesitate to disagree or raise concerns',
        'Agreeable patients do not need explanations',
        'Agreeableness is a medical diagnosis'
      ],
      answer: 1,
      explanation: 'A patient may sometimes avoid disagreement to preserve a positive relationship, so clinicians should make questions and concerns welcome.'
    },
    {
      question: 'Neuroticism refers to a tendency toward:',
      options: [
        'Organized planning only',
        'Frequent negative emotional experiences such as worry or distress',
        'A lack of intelligence',
        'A specific physical disease'
      ],
      answer: 1,
      explanation: 'Neuroticism is a personality dimension and should not be used to dismiss a patient’s symptoms.'
    },
    {
      question: 'Health locus of control concerns a person’s beliefs about:',
      options: [
        'Which medication has the longest half-life',
        'What influences their health outcomes',
        'How many appointments they have attended',
        'Whether a diagnosis is correct'
      ],
      answer: 1,
      explanation: 'Health locus of control concerns perceived influences on health, including personal actions, powerful others, and chance.'
    },
    {
      question: 'Which statement about locus of control is most accurate?',
      options: [
        'A person can hold only one orientation',
        'An internal orientation means the person controls every health outcome',
        'Different orientations can coexist in the same person',
        'A chance orientation proves that a person will reject treatment'
      ],
      answer: 2,
      explanation: 'People may believe that their actions, professional care, and chance all influence health.'
    },
    {
      question: 'Type A and Type B are best described as:',
      options: [
        'Formal psychiatric diagnoses',
        'Historical behavior-pattern concepts',
        'Reliable predictors of every cardiovascular outcome',
        'Categories that replace clinical assessment'
      ],
      answer: 1,
      explanation: 'They are historical behavior-pattern concepts and should not be treated as diagnoses or individual outcome guarantees.'
    },
    {
      question: 'Type D personality is commonly described through:',
      options: [
        'Negative affectivity and social inhibition',
        'Openness and conscientiousness',
        'Optimism and extraversion',
        'Control and commitment'
      ],
      answer: 0,
      explanation: 'Type D is a research construct involving negative affectivity and social inhibition.'
    },
    {
      question: 'Which is the most appropriate use of personality frameworks in care?',
      options: [
        'Use a label to decide what the patient will do',
        'Use traits to dismiss symptoms that seem inconsistent',
        'Use frameworks to guide questions while assessing the individual',
        'Assume that personality causes chronic illness'
      ],
      answer: 2,
      explanation: 'Personality frameworks may guide curiosity, but they should not replace individualized assessment.'
    },
    {
      question: 'Which is one of Rogers’ core conditions for a supportive relationship?',
      options: [
        'Genuineness',
        'Persuasion through pressure',
        'Avoidance of difficult topics',
        'Unconditional agreement with every request'
      ],
      answer: 0,
      explanation: 'Rogers’ core conditions include genuineness, unconditional positive regard, and empathy.'
    },
    {
      question: 'Unconditional positive regard means:',
      options: [
        'Agreeing with every belief or decision',
        'Respecting the person without reducing them to a judgment about their behavior',
        'Avoiding all professional boundaries',
        'Withholding clinical recommendations'
      ],
      answer: 1,
      explanation: 'Respect does not require agreement; it means treating the person with dignity while communicating honestly.'
    },
    {
      question: 'Empathy in clinical care involves:',
      options: [
        'Claiming to feel exactly what the patient feels',
        'Understanding the patient’s perspective while maintaining professional boundaries',
        'Making decisions without consulting the patient',
        'Avoiding discussion of emotions'
      ],
      answer: 1,
      explanation: 'Empathy involves seeking to understand the patient’s experience without abandoning professional boundaries.'
    },
    {
      question: 'Which response best reflects person-centred care?',
      options: [
        '“You are not following instructions, so there is nothing to discuss.”',
        '“Tell me what has made this treatment difficult, and we can review the options together.”',
        '“Your personality explains why you are not improving.”',
        '“I will decide without asking about your preferences.”'
      ],
      answer: 1,
      explanation: 'Person-centred care invites the patient’s perspective and supports collaborative, clinically appropriate decisions.'
    },
    {
      question: 'What is the main message of personality-informed care?',
      options: [
        'Personality is more important than medical evidence',
        'A prescription alone guarantees a successful outcome',
        'Medical care should consider the person’s experience, communication, and context',
        'Patients should be placed into fixed personality categories'
      ],
      answer: 2,
      explanation: 'Good care combines medical evidence with attention to the person receiving care, without stereotyping.'
    }
  ]
};

export const lessons = [personalityAndHealthLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default personalityAndHealthLesson;
