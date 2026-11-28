// PatientBehindTheSymptoms.js

export const patientBehindTheSymptomsLesson = {
  id: 'patient-behind-the-symptoms',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-14',
  addedOrder: 18,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'Personality and Health: Understanding the Patient Behind the Symptoms',
  subtitle: 'How personality traits, health beliefs, and emotional patterns influence illness behaviour and clinical care',
  level: 'Beginner to Intermediate',
  time: '18–22 min',
  description:
    'Explore how personality influences symptom perception, communication with healthcare professionals, treatment adherence, health locus of control, and person-centred clinical care.',

  video: {
    youtubeId: 'J3ywDVWdSMc',
    title: 'Personality and Health: Understanding the Patient Behind the Symptoms'
  },

  stepsTitle: 'Five-Stage Personality & Illness Behaviour Sequence',
  stepsIcon: '🧠',
  steps: [
    {
      title: 'Decoding the Patient’s Mind',
      description:
        'Understand why medical decisions are influenced not only by objective clinical facts but also by personality, beliefs, emotions, and illness perceptions.'
    },
    {
      title: 'The Big Five Personality Traits',
      description:
        'Explore openness, conscientiousness, extraversion, agreeableness, and neuroticism and their possible relationships with health behaviour.'
    },
    {
      title: 'Health Locus of Control',
      description:
        'Understand whether people attribute their health outcomes to personal actions, powerful others, or chance.'
    },
    {
      title: 'Personality Types A, B, C, and D',
      description:
        'Examine historical personality patterns associated with stress, emotional expression, and health-related behaviour.'
    },
    {
      title: 'Person-Centred Clinical Care',
      description:
        'Apply Carl Rogers’ principles of congruence, unconditional positive regard, and empathy in healthcare interactions.'
    }
  ],

  frameworks: [
    {
      title: 'The Big Five Personality Framework (OCEAN)',
      description:
        'A widely used model describing five broad dimensions of personality.',
      items: [
        {
          title: 'Openness',
          description:
            'Curiosity, imagination, and willingness to consider new experiences and information.'
        },
        {
          title: 'Conscientiousness',
          description:
            'Organisation, responsibility, self-discipline, and goal-directed behaviour.'
        },
        {
          title: 'Extraversion',
          description:
            'Sociability, assertiveness, activity, and positive engagement with others.'
        },
        {
          title: 'Agreeableness',
          description:
            'Cooperation, trust, compassion, and concern for interpersonal harmony.'
        },
        {
          title: 'Neuroticism',
          description:
            'A tendency to experience negative emotions such as anxiety, worry, and emotional distress.'
        }
      ]
    },
    {
      title: 'Health Locus of Control',
      description:
        'The Health Locus of Control framework explains how individuals perceive the factors controlling their health outcomes.',
      items: [
        {
          title: 'Internal Health Locus of Control',
          description:
            'The individual believes personal behaviour and decisions significantly influence health outcomes.'
        },
        {
          title: 'Powerful Others Health Locus of Control',
          description:
            'The individual believes health is primarily influenced by doctors, healthcare professionals, or other influential people.'
        },
        {
          title: 'Chance Health Locus of Control',
          description:
            'The individual believes health outcomes are largely determined by luck, fate, or unpredictable circumstances.'
        }
      ]
    },
    {
      title: 'Personality Types A, B, C, and D',
      description:
        'Historical personality classifications used to discuss patterns of behaviour, emotional expression, and stress.',
      items: [
        {
          title: 'Type A',
          description:
            'Traditionally associated with competitiveness, time urgency, impatience, and hostility.'
        },
        {
          title: 'Type B',
          description:
            'Traditionally associated with a more relaxed, patient, and less competitive behavioural style.'
        },
        {
          title: 'Type C',
          description:
            'A proposed pattern involving emotional suppression, conflict avoidance, and difficulty expressing negative emotions. It is not an established clinical diagnosis.'
        },
        {
          title: 'Type D',
          description:
            'Distressed personality pattern characterised by negative affectivity and social inhibition.'
        }
      ]
    },
    {
      title: 'Carl Rogers’ Person-Centred Approach',
      description:
        'A humanistic approach that emphasises the therapeutic relationship and the patient’s capacity for personal growth.',
      items: [
        {
          title: 'Congruence',
          description:
            'The clinician communicates genuinely and authentically rather than hiding behind an artificial professional role.'
        },
        {
          title: 'Unconditional Positive Regard',
          description:
            'The clinician accepts and respects the patient without judging their personal worth.'
        },
        {
          title: 'Empathy',
          description:
            'The clinician understands the patient’s feelings and experiences from the patient’s perspective while maintaining professional boundaries.'
        }
      ]
    }
  ],

  sections: [
    {
      id: 'personality-and-health',
      heading: '1. Introduction: The Patient Behind the Symptoms',
      content: `
Medical treatment is not simply a matter of diagnosing a disease and prescribing medication. Patients interpret symptoms, evaluate health risks, communicate concerns, and make treatment decisions through their individual psychological and behavioural patterns.

Two people with the same medical condition may respond very differently. One may carefully monitor blood pressure, attend follow-up appointments, and take medication regularly. Another may minimise symptoms, postpone appointments, or discontinue medication when they feel better.

These differences may be influenced by personality, previous experiences, health beliefs, emotional responses, social circumstances, and access to healthcare.

**Illness perception** refers to the way an individual understands and interprets a health condition.

For example, a patient with hypertension may believe that the condition is temporary because headaches have disappeared. However, hypertension can remain asymptomatic while still requiring long-term management.

The patient's subjective understanding may therefore differ from the medical explanation.

**Clinical significance:**

Healthcare professionals should explore what patients believe about their illness rather than assuming that providing medical information automatically produces behaviour change.

Useful questions include:
- What do you understand about your condition?
- What concerns you most about your treatment?
- What makes it difficult to follow your medication schedule?
- What do you expect will happen if you stop treatment?
      `
    },
    {
      id: 'big-five',
      heading: '2. The Big Five Personality Traits: OCEAN',
      content: `
The Big Five is a widely researched framework used to describe five broad dimensions of human personality.

The acronym OCEAN represents:

- Openness
- Conscientiousness
- Extraversion
- Agreeableness
- Neuroticism

These traits exist along continua. Individuals are not simply divided into fixed personality categories.

**A. Openness to Experience**

People with higher openness may be curious, imaginative, and interested in exploring new information.

Possible healthcare implications:
- May actively search for detailed medical information.
- May ask questions about alternative treatment approaches.
- May be more willing to consider new healthcare technologies.

People with lower openness may prefer familiar routines and established treatment approaches.

Clinical consideration: Provide reliable information and discuss the evidence behind treatment choices. Openness does not automatically mean that a patient prefers alternative medicine or rejects conventional treatment.

**B. Conscientiousness**

Conscientiousness involves organisation, responsibility, planning, and self-discipline.

Possible healthcare implications:
- May be more likely to maintain medication schedules.
- May attend routine appointments.
- May monitor health indicators.
- May follow structured lifestyle recommendations.

Research has frequently associated higher conscientiousness with healthier behaviours and better long-term health outcomes.

Patients who struggle with organisation may benefit from:
- Simplified medication schedules.
- Once-daily formulations when clinically appropriate.
- Pill organisers.
- Smartphone reminders.
- Written treatment plans.
- Family or caregiver support when appropriate.

Clinical consideration: Do not interpret missed doses automatically as carelessness. Cost, adverse effects, forgetfulness, health literacy, and treatment complexity may also contribute.

**C. Extraversion**

Extraversion involves sociability, assertiveness, and a tendency to seek interpersonal interaction.

Possible healthcare implications:
- Some patients may communicate actively with healthcare professionals.
- Some may prefer group-based education or peer support.
- More introverted patients may prefer private conversations or additional time to express concerns.

Clinical consideration: Use open-ended questions and provide opportunities for every patient to speak. Do not assume that quiet patients have no concerns.

**D. Agreeableness**

Agreeableness involves cooperation, trust, compassion, and interpersonal sensitivity.

Possible healthcare implications:
- Some patients may cooperate readily with treatment recommendations.
- Some may avoid disagreeing with clinicians.
- Some may hesitate to disclose adverse effects because they do not want to disappoint their healthcare provider.

Clinical consideration: Ask directly about medication problems and reassure patients that reporting side effects or treatment difficulties is important and will not be judged.

**E. Neuroticism**

Neuroticism describes a tendency to experience negative emotional states such as anxiety, worry, and emotional distress.

Possible healthcare implications:
- Increased concern about physical symptoms.
- Greater attention to bodily sensations.
- More frequent worry about disease progression.
- Difficulty coping with diagnostic uncertainty.

Some patients may experience heightened health anxiety or catastrophise ordinary bodily sensations.

Clinical consideration:
- Listen without dismissing symptoms.
- Explain findings clearly.
- Address uncertainty honestly.
- Provide appropriate follow-up instructions.
- Assess anxiety when clinically indicated.

**Important:** Personality traits influence probabilities and tendencies, not fixed behaviours. No trait alone determines whether a patient will adhere to treatment.
      `
    },
    {
      id: 'health-locus-control',
      heading: '3. Health Locus of Control: Who Controls Your Health?',
      content: `
Health Locus of Control is associated with the work of psychologist Kenneth Wallston and colleagues.

It describes how people perceive the factors responsible for their health outcomes.

The framework commonly distinguishes three dimensions.

**A. Internal Health Locus of Control**

People with an internal orientation believe their own actions can influence their health.

Example:
A person with hypertension believes that taking prescribed medication, following dietary recommendations, exercising, and attending check-ups can help control blood pressure.

Possible clinical implications:
- Active participation in treatment.
- Greater interest in preventive care.
- Personal responsibility for lifestyle changes.

However, an excessively strong sense of personal control may sometimes lead to self-blame when illness occurs.

**B. Powerful Others Health Locus of Control**

People with this orientation believe that influential individuals, especially healthcare professionals, have an important role in determining health outcomes.

Example:
A patient believes that their doctor is responsible for managing their condition and expects the doctor to make most treatment decisions.

Possible clinical implications:
- Trust in medical professionals.
- Willingness to follow professional recommendations.
- Possible dependence on healthcare professionals for ongoing decisions.

The clinical objective is not to eliminate trust in doctors. It is to encourage shared decision-making and help patients develop confidence in appropriate self-management.

**C. Chance Health Locus of Control**

People with this orientation believe that health outcomes are strongly influenced by luck, fate, genetics, or unpredictable events.

Example:
A patient may believe that developing diabetes is entirely a matter of destiny and that lifestyle changes will make little difference.

Possible clinical implications:
- Reduced perceived personal influence.
- Difficulty maintaining preventive behaviours.
- Possible fatalistic attitudes.

However, genetics and chance genuinely influence health. Clinicians should distinguish realistic recognition of uncontrollable factors from the belief that personal actions can never make a difference.

**Clinical application**

A healthcare professional can assess health locus of control by asking:

- What do you think influences your health the most?
- How much control do you feel you have over your condition?
- What role do you think your doctor plays?
- Do you believe lifestyle changes can make a difference?

The answers can help clinicians adapt education and encourage realistic, shared responsibility.
      `
    },
    {
      id: 'personality-types',
      heading: '4. Personality Types A, B, C, and D',
      content: `
Personality types A, B, C, and D are commonly discussed in health psychology. They represent historical or proposed behavioural patterns rather than universally accepted diagnostic categories.

**A. Type A Behaviour Pattern**

Traditionally associated with:
- Strong competitiveness.
- Time urgency.
- Impatience.
- High achievement orientation.
- Irritability and hostility in some individuals.

Historically, researchers investigated Type A behaviour in relation to coronary heart disease.

Later research suggested that hostility and related emotional patterns may be particularly relevant to cardiovascular risk, rather than the entire Type A pattern being equally important.

Chronic stress and hostility may be associated with physiological stress responses and unhealthy coping behaviours.

Clinical consideration:
- Encourage appropriate stress-management strategies.
- Explore anger, work-related stress, and lifestyle patterns.
- Assess cardiovascular risk using established clinical factors.

Being ambitious or busy does not automatically mean that a person has increased cardiovascular risk.

**B. Type B Behaviour Pattern**

Traditionally described as:
- Relaxed.
- Patient.
- Less competitive.
- Less driven by time urgency.

Type B is generally presented as the contrasting behavioural pattern to Type A.

It should not be interpreted as a guarantee of good health or low cardiovascular risk.

**C. Type C Behaviour Pattern**

A proposed pattern often associated with:
- Conflict avoidance.
- Emotional suppression.
- Difficulty expressing anger.
- Excessive concern about pleasing others.

In healthcare settings, a patient who avoids expressing disagreement may fail to communicate important symptoms, concerns, or treatment difficulties.

Clinical consideration:
- Ask specific questions about pain and adverse effects.
- Create a non-judgmental environment.
- Encourage patients to express disagreement or uncertainty.
- Avoid assuming that apparent cooperation means treatment is comfortable or effective.

Type C is not a universally validated personality diagnosis, and its proposed association with cancer outcomes should not be treated as established causation.

**D. Type D Personality: Distressed Personality**

Type D personality is characterised by two dimensions:

1. Negative Affectivity: A tendency to experience negative emotions such as worry, irritability, and sadness.
2. Social Inhibition: A tendency to inhibit emotional expression and avoid social interaction.

A person with higher levels of both dimensions may experience considerable emotional distress while finding it difficult to communicate those feelings.

Research has investigated Type D personality in relation to cardiovascular disease, quality of life, psychological distress, and rehabilitation outcomes.

However, findings vary across studies and populations. A fixed fourfold increase in cardiac events should not be presented as a universal risk estimate.

Clinical consideration:
- Assess psychological distress.
- Encourage appropriate emotional expression.
- Support participation in cardiac rehabilitation when indicated.
- Explore social support and communication difficulties.
- Provide appropriate psychological support.

**Key distinction:** Personality classifications should help clinicians understand possible behavioural patterns, not label, stereotype, or replace individual patient assessment.
      `
    },
    {
      id: 'person-centred-care',
      heading: '5. Person-Centred Clinical Care: Carl Rogers',
      content: `
Carl Rogers was a major humanistic psychologist who developed the person-centred approach.

The approach emphasises understanding the individual, respecting personal experience, and creating a supportive therapeutic relationship.

In healthcare, patients are more likely to communicate openly when they feel respected, understood, and psychologically safe.

Rogers described three important relational conditions.

**A. Congruence (Genuineness)**

Congruence means that the clinician behaves authentically and communicates honestly.

Clinical example:
A doctor explains uncertainty about a diagnosis rather than pretending to know something that has not yet been established.

Application:
- Communicate honestly.
- Avoid unnecessary professional pretence.
- Maintain appropriate professional boundaries.
- Be consistent between words and actions.

**B. Unconditional Positive Regard**

This means accepting and respecting the patient as a person without judging their intrinsic worth.

Clinical example:
A patient admits that they have stopped taking medication. Instead of criticising them, the clinician explores the reasons behind the decision.

Application:
- Avoid blame.
- Respect individual differences.
- Listen without judgement.
- Encourage honest disclosure.

**C. Empathy**

Empathy involves understanding the patient's emotional experience from their perspective while maintaining the clinician's own professional boundaries.

Clinical example:
A patient is frightened about a possible cancer diagnosis. The clinician acknowledges the fear, listens carefully, and explains the next steps.

Application:
- Listen actively.
- Acknowledge emotions.
- Use reflective statements.
- Clarify concerns.
- Avoid minimising distress.

**The importance of person-centred care**

When patients feel heard and respected, they may become more willing to discuss barriers, participate in decisions, and collaborate with healthcare professionals.

The aim is not simply compliance. It is informed participation and treatment concordance: a collaborative process in which the treatment plan reflects clinical evidence and the patient's circumstances and preferences.
      `
    },
    {
      id: 'clinical-integration',
      heading: '6. Integrating Personality into Clinical Practice',
      content: `
Consider a patient diagnosed with hypertension who frequently misses medication doses.

A clinician should not immediately conclude that the patient is irresponsible.

Instead, the clinician can explore several possible influences.

**Personality-related factors**
- Difficulty with organisation.
- Anxiety about medication.
- Reluctance to disagree with the doctor.
- Preference for independent decision-making.

**Health-belief factors**
- Belief that medication is necessary only when symptoms are present.
- Low confidence in the benefits of long-term treatment.
- Fear of adverse effects.

**Practical factors**
- Medication cost.
- Complex dosing schedules.
- Forgetfulness.
- Limited access to healthcare.
- Lack of social support.

**A person-centred intervention plan**

1. Explore the patient's understanding of hypertension.
2. Identify practical and psychological barriers.
3. Explain the benefits and risks of treatment in understandable language.
4. Discuss treatment options and patient preferences.
5. Simplify the medication schedule when clinically appropriate.
6. Use reminders or pill organisers if helpful.
7. Agree on realistic follow-up goals.
8. Reassess adherence and treatment difficulties without blame.

This approach combines psychological understanding with practical clinical problem-solving.

**Final takeaway**

Personality is one part of the patient’s health experience. Effective healthcare considers the whole person, including beliefs, emotions, behaviour, relationships, and practical circumstances.
      `
    }
  ],

  keyPoints: [
    'Personality can influence symptom interpretation, healthcare communication, coping, and treatment behaviour.',
    'The Big Five personality traits are openness, conscientiousness, extraversion, agreeableness, and neuroticism.',
    'Conscientiousness is frequently associated with healthier behaviours and better treatment adherence.',
    'Health Locus of Control describes internal, powerful-others, and chance orientations.',
    'Type A, B, C, and D are behavioural classifications, not formal clinical diagnoses.',
    'Type D involves negative affectivity and social inhibition.',
    'Carl Rogers identified congruence, unconditional positive regard, and empathy as core relational conditions.',
    'Person-centred care promotes shared decision-making and open communication.',
    'Personality should never be used to stereotype patients or replace individual assessment.',
    'Treatment adherence is influenced by psychological, social, clinical, and practical factors.'
  ],

  rapid: [
    {
      term: 'OCEAN',
      meaning: 'Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.'
    },
    {
      term: 'Openness',
      meaning: 'Curiosity and willingness to consider new experiences.'
    },
    {
      term: 'Conscientiousness',
      meaning: 'Organisation, responsibility, and self-discipline.'
    },
    {
      term: 'Extraversion',
      meaning: 'Sociability, assertiveness, and interpersonal engagement.'
    },
    {
      term: 'Agreeableness',
      meaning: 'Cooperation, trust, and interpersonal sensitivity.'
    },
    {
      term: 'Neuroticism',
      meaning: 'Tendency to experience negative emotions and emotional distress.'
    },
    {
      term: 'Internal Locus of Control',
      meaning: 'Belief that personal actions influence health outcomes.'
    },
    {
      term: 'Powerful Others',
      meaning: 'Belief that doctors or other influential people control health outcomes.'
    },
    {
      term: 'Chance Locus of Control',
      meaning: 'Belief that luck, fate, or chance strongly influences health.'
    },
    {
      term: 'Type A',
      meaning: 'Historical pattern associated with competitiveness, urgency, and sometimes hostility.'
    },
    {
      term: 'Type B',
      meaning: 'Historical pattern associated with a more relaxed behavioural style.'
    },
    {
      term: 'Type C',
      meaning: 'Proposed pattern associated with emotional suppression and conflict avoidance.'
    },
    {
      term: 'Type D',
      meaning: 'Distressed personality involving negative affectivity and social inhibition.'
    },
    {
      term: 'Congruence',
      meaning: 'Genuine and authentic clinician behaviour.'
    },
    {
      term: 'Unconditional Positive Regard',
      meaning: 'Acceptance and respect without judgement.'
    },
    {
      term: 'Empathy',
      meaning: 'Understanding the patient’s emotional experience from their perspective.'
    },
    {
      term: 'Person-Centred Care',
      meaning: 'Care that respects the patient’s experiences, needs, preferences, and participation.'
    }
  ],

  animation: 'personality-and-health',

  quiz: [
    {
      question: 'Which framework describes five broad dimensions of personality?',
      options: [
        'OCEAN',
        'ABCDE',
        'SMART',
        'PQRST'
      ],
      answer: 0,
      explanation:
        'OCEAN represents Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.'
    },
    {
      question: 'Which Big Five trait is most closely associated with organisation and self-discipline?',
      options: [
        'Openness',
        'Conscientiousness',
        'Extraversion',
        'Neuroticism'
      ],
      answer: 1,
      explanation:
        'Conscientiousness involves organisation, responsibility, planning, and self-regulation.'
    },
    {
      question: 'A patient regularly organises medication and attends appointments. Which trait may support this behaviour?',
      options: [
        'Conscientiousness',
        'Neuroticism',
        'Low openness',
        'Social inhibition'
      ],
      answer: 0,
      explanation:
        'Conscientiousness is associated with organised and goal-directed behaviour.'
    },
    {
      question: 'A patient is afraid to report side effects because they do not want to disappoint their doctor. Which trait may contribute?',
      options: [
        'Agreeableness',
        'Openness',
        'Extraversion',
        'Conscientiousness'
      ],
      answer: 0,
      explanation:
        'Highly agreeable individuals may sometimes avoid disagreement or disappointing others.'
    },
    {
      question: 'Which personality dimension is associated with a tendency to experience anxiety and negative emotions?',
      options: [
        'Openness',
        'Agreeableness',
        'Neuroticism',
        'Conscientiousness'
      ],
      answer: 2,
      explanation:
        'Neuroticism describes a tendency to experience negative emotional states.'
    },
    {
      question: 'What does an internal health locus of control mean?',
      options: [
        'Health depends entirely on doctors',
        'Health depends entirely on luck',
        'Personal actions can influence health',
        'Health cannot be influenced'
      ],
      answer: 2,
      explanation:
        'An internal orientation involves believing that personal actions influence health outcomes.'
    },
    {
      question: 'A patient believes that their doctor is mainly responsible for controlling their health. Which orientation is this?',
      options: [
        'Internal',
        'Powerful others',
        'Chance',
        'Type B'
      ],
      answer: 1,
      explanation:
        'Powerful-others orientation attributes health control to influential people such as healthcare professionals.'
    },
    {
      question: 'A patient believes that health outcomes are mainly determined by luck and fate. Which orientation is this?',
      options: [
        'Internal',
        'Powerful others',
        'Chance',
        'Extraversion'
      ],
      answer: 2,
      explanation:
        'Chance orientation attributes health outcomes to luck, fate, or unpredictable circumstances.'
    },
    {
      question: 'Which historical personality pattern is associated with competitiveness and time urgency?',
      options: [
        'Type A',
        'Type B',
        'Type C',
        'Type D'
      ],
      answer: 0,
      explanation:
        'Type A is traditionally associated with competitiveness, impatience, and time urgency.'
    },
    {
      question: 'Which pattern is traditionally described as more relaxed and less competitive?',
      options: [
        'Type A',
        'Type B',
        'Type C',
        'Type D'
      ],
      answer: 1,
      explanation:
        'Type B is traditionally described as relatively relaxed and less time-urgent.'
    },
    {
      question: 'Which proposed personality pattern is associated with emotional suppression and conflict avoidance?',
      options: [
        'Type A',
        'Type B',
        'Type C',
        'Type D'
      ],
      answer: 2,
      explanation:
        'Type C is a proposed pattern associated with emotional suppression and conflict avoidance.'
    },
    {
      question: 'What are the two main dimensions of Type D personality?',
      options: [
        'Openness and extraversion',
        'Negative affectivity and social inhibition',
        'Competitiveness and urgency',
        'Empathy and congruence'
      ],
      answer: 1,
      explanation:
        'Type D involves negative affectivity and social inhibition.'
    },
    {
      question: 'Who developed the person-centred approach discussed in this lesson?',
      options: [
        'Sigmund Freud',
        'Carl Rogers',
        'Ivan Pavlov',
        'B. F. Skinner'
      ],
      answer: 1,
      explanation:
        'Carl Rogers was a major humanistic psychologist associated with the person-centred approach.'
    },
    {
      question: 'What does congruence mean in Rogers’ approach?',
      options: [
        'Strict control of the patient',
        'Genuine and authentic behaviour',
        'Avoiding emotional communication',
        'Giving orders without discussion'
      ],
      answer: 1,
      explanation:
        'Congruence means the clinician behaves genuinely and authentically.'
    },
    {
      question: 'What is unconditional positive regard?',
      options: [
        'Agreeing with every patient decision',
        'Accepting and respecting the patient without judgement',
        'Avoiding difficult conversations',
        'Promising that treatment will always work'
      ],
      answer: 1,
      explanation:
        'It involves respecting the patient’s intrinsic worth without judgement.'
    },
    {
      question: 'What does empathy involve in person-centred care?',
      options: [
        'Ignoring emotional concerns',
        'Understanding the patient’s perspective',
        'Making decisions without consultation',
        'Agreeing with every statement'
      ],
      answer: 1,
      explanation:
        'Empathy involves understanding the patient’s emotional experience while maintaining professional boundaries.'
    },
    {
      question: 'A patient misses doses because the medication schedule is complicated. What is an appropriate response?',
      options: [
        'Label the patient irresponsible',
        'Stop all medication',
        'Explore barriers and simplify the regimen when appropriate',
        'Avoid discussing adherence'
      ],
      answer: 2,
      explanation:
        'A person-centred approach identifies barriers and develops practical solutions.'
    },
    {
      question: 'Which statement about personality and health is most accurate?',
      options: [
        'Personality completely determines health outcomes',
        'Personality has no relationship with health behaviour',
        'Personality may influence behaviour but does not determine it',
        'Personality can replace clinical assessment'
      ],
      answer: 2,
      explanation:
        'Personality is one influence among clinical, social, emotional, and practical factors.'
    },
    {
      question: 'Why should clinicians avoid stereotyping patients using Type A–D classifications?',
      options: [
        'These labels replace all clinical information',
        'They are not formal diagnoses and cannot describe every individual',
        'They are used only in pharmacology',
        'They accurately predict every health outcome'
      ],
      answer: 1,
      explanation:
        'These classifications have limitations and should not replace individual assessment.'
    },
    {
      question: 'What is the central goal of person-centred clinical care?',
      options: [
        'Achieving obedience through pressure',
        'Ignoring patient preferences',
        'Supporting respectful collaboration and informed participation',
        'Making every patient follow an identical plan'
      ],
      answer: 2,
      explanation:
        'Person-centred care respects individual needs and encourages shared decision-making.'
    }
  ]
};

export const lessons = [patientBehindTheSymptomsLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default patientBehindTheSymptomsLesson;
