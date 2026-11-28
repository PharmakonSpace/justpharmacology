// PsychologicalDisordersInHealthcare.js

export const psychologicalDisordersInHealthcare = {
  id: 'psychological-disorders-in-healthcare',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-14',
  addedOrder: 19,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'The Hidden Psychological Burden of Physical Illness',
  subtitle: 'Understanding anxiety, depression, somatic symptoms, and the biological connection between mind and body',
  level: 'Beginner to Intermediate',
  time: '20–25 min',
  description:
    'Explore how unrecognised psychological disorders can complicate physical illness, influence treatment adherence, produce distressing physical symptoms, and affect the relationship between mind and body.',

  video: {
    youtubeId: 'g36M6Wa0fs8',
    title: 'The Hidden Psychological Burden of Physical Illness'
  },

  stepsTitle: 'Five-Stage Psychological Comorbidity & Mind–Body Sequence',
  stepsIcon: '🩺',
  steps: [
    {
      title: 'The Hidden Healthcare Crisis',
      description:
        'Understand how unrecognised psychological disorders can complicate physical illness, recovery, hospitalisation, and treatment adherence.'
    },
    {
      title: 'Anxiety and Panic Disorders',
      description:
        'Explore generalised anxiety, panic attacks, their physical manifestations, and their importance in clinical assessment.'
    },
    {
      title: 'Depression in Physical Illness',
      description:
        'Understand depressive symptoms in patients with chronic disease and the impact of depression on treatment adherence.'
    },
    {
      title: 'Somatic Symptoms and Related Disorders',
      description:
        'Explore somatic symptom disorder, illness anxiety disorder, and functional neurological disorder.'
    },
    {
      title: 'The Mind–Body Biological Connection',
      description:
        'Understand the bidirectional relationship between psychological distress, the nervous system, and physical health.'
    }
  ],

  frameworks: [
    {
      title: 'Anxiety and Panic: Understanding the Difference',
      description:
        'Generalised anxiety and panic attacks involve different patterns of fear and physiological arousal.',
      items: [
        {
          title: 'Generalised Anxiety Disorder (GAD)',
          description:
            'Persistent and excessive worry about multiple areas of life, accompanied by symptoms such as restlessness, fatigue, muscle tension, and sleep disturbance.'
        },
        {
          title: 'Panic Attack',
          description:
            'An abrupt episode of intense fear or discomfort that reaches a peak within minutes and may involve palpitations, sweating, breathlessness, dizziness, and fear of dying.'
        }
      ]
    },
    {
      title: 'Major Depressive Disorder (MDD)',
      description:
        'A depressive disorder involving persistent changes in mood, interest, cognition, and functioning.',
      items: [
        {
          title: 'Depressed Mood',
          description:
            'Persistent sadness, emptiness, or depressed mood.'
        },
        {
          title: 'Anhedonia',
          description:
            'Markedly reduced interest or pleasure in activities.'
        },
        {
          title: 'Cognitive Symptoms',
          description:
            'Feelings of worthlessness, excessive guilt, hopelessness, and difficulty concentrating.'
        },
        {
          title: 'Physical and Behavioural Symptoms',
          description:
            'Changes in sleep, appetite, energy, psychomotor activity, and daily functioning.'
        }
      ]
    },
    {
      title: 'Somatic Symptom and Related Disorders',
      description:
        'Conditions involving distressing physical symptoms, health-related anxiety, or disturbances in neurological functioning.',
      items: [
        {
          title: 'Somatic Symptom Disorder',
          description:
            'One or more distressing physical symptoms accompanied by excessive thoughts, feelings, or behaviours related to those symptoms.'
        },
        {
          title: 'Illness Anxiety Disorder',
          description:
            'Persistent preoccupation with having or acquiring a serious illness, generally with absent or mild somatic symptoms.'
        },
        {
          title: 'Functional Neurological Disorder',
          description:
            'Neurological symptoms such as weakness, abnormal movement, sensory disturbance, or seizures that are associated with altered nervous system functioning and demonstrate clinical features of incompatibility with recognised neurological disease.'
        }
      ]
    },
    {
      title: 'The Mind–Body Connection',
      description:
        'Psychological and physical processes influence each other through interconnected neural, endocrine, immune, and autonomic pathways.',
      items: [
        {
          title: 'Central Nervous System',
          description:
            'Processes emotional experiences, stress, thoughts, and sensory information.'
        },
        {
          title: 'Autonomic Nervous System',
          description:
            'Regulates involuntary functions such as heart rate, digestion, and stress responses.'
        },
        {
          title: 'Vagus Nerve',
          description:
            'A major communication pathway between the brain and several internal organs, including the gastrointestinal tract.'
        },
        {
          title: 'Enteric Nervous System',
          description:
            'A network of neurons within the gastrointestinal tract that coordinates many digestive functions.'
        }
      ]
    }
  ],

  sections: [
    {
      id: 'hidden-crisis',
      heading: '1. The Hidden Healthcare Crisis: Psychological Comorbidities',
      content: `
Healthcare professionals traditionally focus on identifying and treating physical conditions such as infections, fractures, cardiovascular diseases, and chronic illnesses.

However, many patients also experience psychological disorders that may remain unrecognised during routine medical care.

These psychological conditions can occur alongside physical illnesses. This is known as **psychiatric or psychological comorbidity**.

For example:
- A patient with diabetes may also experience depression.
- A patient undergoing surgery may experience severe anxiety.
- A patient with chronic pain may develop persistent psychological distress.
- A patient with cardiovascular disease may experience panic symptoms.

**Why does this matter?**

Unrecognised psychological disorders can complicate physical healthcare in several ways.

**A. Treatment Adherence**

Depression, anxiety, and other psychological difficulties may make it harder for patients to:
- Take medication regularly.
- Attend follow-up appointments.
- Follow dietary recommendations.
- Maintain exercise routines.
- Participate in rehabilitation.

**B. Recovery and Hospitalisation**

Psychological distress may be associated with:
- Increased perception of pain.
- Difficulty coping with medical procedures.
- Sleep disturbance.
- Reduced participation in rehabilitation.
- Longer recovery or hospital stays in some patient groups.

**C. Overall Health Outcomes**

Psychological disorders occurring alongside physical illness are associated with poorer quality of life and, in some populations, worse clinical outcomes.

The relationship is complex and may involve disease severity, treatment access, lifestyle, biological mechanisms, and social circumstances.

**Clinical takeaway**

Treating the physical disease without assessing relevant psychological difficulties may leave important barriers to recovery unaddressed.

Healthcare should consider both physical and psychological needs.
      `
    },
    {
      id: 'anxiety-panic',
      heading: '2. Anxiety and Panic Disorders: When Fear Becomes Physical',
      content: `
Anxiety is a normal human response to perceived threats. However, when anxiety becomes persistent, excessive, difficult to control, and disruptive to daily functioning, it may indicate an anxiety disorder.

**A. Generalised Anxiety Disorder (GAD)**

Generalised Anxiety Disorder involves excessive and difficult-to-control worry about multiple areas of life.

Examples include:
- Health.
- Family.
- Work.
- Finances.
- Everyday responsibilities.

In adults, diagnostic criteria generally require excessive anxiety and worry occurring more days than not for at least six months, together with associated symptoms and clinically significant distress or impairment.

Common symptoms include:
- Restlessness or feeling on edge.
- Fatigue.
- Difficulty concentrating.
- Irritability.
- Muscle tension.
- Sleep disturbance.

**Physical manifestations of anxiety**

Anxiety activates physiological stress-response systems.

Patients may experience:
- Increased heart rate.
- Muscle tension.
- Sweating.
- Gastrointestinal discomfort.
- Headaches.
- Sleep problems.
- Fatigue.

Some patients repeatedly seek medical evaluation because they are worried about bodily sensations or find uncertainty difficult to tolerate.

Clinical assessment should identify both psychological and physical causes rather than assuming that every symptom is anxiety-related.

**B. Panic Attacks**

A panic attack is an abrupt episode of intense fear or discomfort that reaches its peak within minutes.

Common symptoms include:
- Palpitations.
- Sweating.
- Trembling.
- Breathlessness.
- Chest discomfort.
- Dizziness.
- Nausea.
- Fear of losing control.
- Fear of dying.

A panic attack may feel extremely frightening to the patient.

**Anxiety versus Panic Attack**

Generalised anxiety:
- Often develops as persistent or recurring worry.
- Usually relates to anticipated problems or threats.
- May continue over extended periods.
- Often involves ongoing muscle tension and restlessness.

Panic attack:
- Begins abruptly.
- Produces a rapid surge of intense fear or discomfort.
- Reaches peak intensity within minutes.
- May be followed by worry about another attack.

**Clinical importance: Chest Pain**

Panic attacks can produce chest pain, palpitations, sweating, and breathlessness that resemble symptoms of a cardiac emergency.

However, chest pain must never automatically be attributed to anxiety.

Clinicians should first assess for potentially serious causes, including:
- Myocardial infarction.
- Pulmonary embolism.
- Arrhythmias.
- Other cardiovascular or respiratory conditions.

Once appropriate medical assessment has been completed, psychological explanations and supportive interventions can be considered.

**Clinical communication**

Avoid saying:
- You are just imagining it.
- There is nothing wrong with you.
- It is only anxiety.

Instead:
- Acknowledge the patient's symptoms.
- Explain the assessment findings.
- Discuss the relationship between anxiety and physical sensations.
- Provide appropriate management and follow-up.

**Important distinction:** A panic attack is not automatically the same as Panic Disorder. Panic Disorder involves recurrent unexpected panic attacks together with persistent concern or maladaptive behavioural changes.
      `
    },
    {
      id: 'depression-physical-illness',
      heading: '3. Depression in Physical Illness: The Adherence Challenge',
      content: `
Depression is an important psychological comorbidity in patients with chronic and serious physical illnesses.

It may occur alongside:
- Cancer.
- Diabetes.
- Cardiovascular disease.
- Chronic kidney disease.
- Chronic pain.
- Neurological disorders.

Depression affects mood, motivation, thinking, behaviour, and everyday functioning.

**A. Major Depressive Disorder (MDD)**

A major depressive episode involves at least five symptoms occurring during the same two-week period, representing a change from previous functioning.

At least one of the symptoms must be:
1. Depressed mood.
2. Markedly reduced interest or pleasure (anhedonia).

Other possible symptoms include:
- Significant changes in appetite or weight.
- Insomnia or excessive sleeping.
- Psychomotor agitation or retardation.
- Fatigue or loss of energy.
- Feelings of worthlessness or excessive guilt.
- Reduced concentration or indecisiveness.
- Recurrent thoughts of death or suicide.

Symptoms must cause clinically significant distress or impairment and be evaluated in the context of the patient's medical condition and other possible causes.

**B. The Diagnostic Challenge in Physical Illness**

Patients with severe physical illnesses may already experience:
- Fatigue.
- Appetite changes.
- Sleep disturbance.
- Reduced activity.
- Difficulty concentrating.

These symptoms can overlap with depression.

For example, a patient undergoing cancer treatment may experience fatigue because of the illness, treatment effects, depression, or a combination of factors.

Therefore, clinicians should not diagnose depression based on fatigue alone.

They should assess:
- Persistent depressed mood.
- Loss of interest or pleasure.
- Excessive guilt.
- Worthlessness.
- Hopelessness.
- Suicidal thoughts.
- Functional impairment.

**C. Depression and Medication Adherence**

Depression may interfere with treatment adherence through:
- Reduced motivation.
- Difficulty concentrating.
- Hopelessness.
- Low energy.
- Feelings of helplessness.
- Reduced confidence in the ability to improve health.

A patient may understand the importance of medication but struggle to maintain the routine.

This is why depression screening can be important in patients with chronic medical conditions.

**D. Learned Helplessness**

Learned helplessness describes a psychological pattern in which repeated experiences of uncontrollable negative events may lead an individual to believe that their actions cannot change the outcome.

In healthcare, a patient experiencing persistent illness or repeated treatment failures may develop feelings of helplessness.

However, learned helplessness is not the explanation for every case of depression or non-adherence.

**Clinical approach**

- Screen for depression when clinically indicated.
- Assess suicide risk when relevant.
- Explore medication and lifestyle barriers.
- Provide appropriate psychological or psychiatric care.
- Coordinate physical and mental healthcare.
- Encourage achievable treatment goals.

**Key point:** Depression is not simply sadness. It is a potentially serious condition that can affect cognition, motivation, functioning, and physical healthcare outcomes.
      `
    },
    {
      id: 'somatization',
      heading: '4. Somatization and Physical Symptoms: When the Body Speaks',
      content: `
Psychological distress and physical symptoms can be closely connected.

Some patients experience persistent or distressing physical symptoms alongside excessive thoughts, emotions, or behaviours related to those symptoms.

It is essential to understand that these symptoms are real experiences for the patient.

**A. Somatic Symptom Disorder**

Somatic Symptom Disorder involves one or more distressing physical symptoms accompanied by excessive or disproportionate thoughts, feelings, or behaviours related to the symptoms.

Examples of physical complaints may include:
- Pain.
- Fatigue.
- Gastrointestinal discomfort.
- Weakness.
- Other persistent bodily symptoms.

Important features may include:
- Persistent concern about the seriousness of symptoms.
- High levels of health-related anxiety.
- Excessive time and energy devoted to symptoms.
- Disruption of daily functioning.

**Important:** Symptoms do not need to be medically unexplained for Somatic Symptom Disorder to be diagnosed. A patient may have a genuine medical condition and also experience excessive distress related to it.

These patients are not necessarily faking symptoms.

**B. Illness Anxiety Disorder**

Illness Anxiety Disorder involves persistent preoccupation with having or acquiring a serious illness.

Common characteristics include:
- High health anxiety.
- Excessive checking of the body.
- Repeated searches for medical information.
- Repeated reassurance-seeking.
- Avoidance of medical appointments in some patients.

Somatic symptoms are generally absent or mild.

For example, a person may repeatedly fear having cancer despite medical reassurance and minimal physical symptoms.

Two possible behavioural patterns include:

1. Care-seeking: Frequently visiting healthcare professionals for reassurance.
2. Care-avoidant: Avoiding doctors or medical investigations because of fear.

**C. Functional Neurological Disorder (FND)**

Functional Neurological Disorder is also known as Conversion Disorder.

It involves neurological symptoms such as:
- Limb weakness.
- Abnormal movements.
- Tremors.
- Sensory disturbances.
- Visual symptoms.
- Functional seizures.

The symptoms are associated with altered nervous system functioning and are diagnosed using positive clinical features that demonstrate incompatibility with recognised neurological disease patterns.

For example, a patient may experience episodes resembling epileptic seizures that are diagnosed as functional seizures after appropriate clinical assessment.

**Important clinical clarification**

FND is not simply a symptom caused by imagined illness or necessarily a response to trauma.

Psychological stress or trauma may be relevant in some cases, but they are not required for diagnosis.

FND is a genuine neurological condition and requires appropriate assessment and treatment.

**D. The Importance of Clinical Communication**

One of the most damaging statements a clinician can make is:

It is all in your head.

This can make patients feel dismissed and misunderstood.

A better approach includes:

1. Acknowledge that the symptoms are real.
2. Assess for relevant medical causes.
3. Explain the diagnosis in understandable language.
4. Discuss how nervous system functioning can contribute to symptoms.
5. Develop an appropriate treatment and rehabilitation plan.
6. Arrange follow-up and reassessment when needed.

**Clinical takeaway**

The absence of a clear structural abnormality does not mean that a patient's suffering is imaginary.
      `
    },
    {
      id: 'mind-body',
      heading: '5. The Mind–Body Biological Connection',
      content: `
The relationship between psychological health and physical health is bidirectional.

This means that psychological distress can influence physical functioning, while physical illness can also produce psychological distress.

**A. The Vicious Cycle of Physical and Psychological Illness**

Consider a patient with a chronic painful condition.

The sequence may look like this:

1. Chronic physical illness produces persistent pain.
2. Persistent pain interferes with sleep and daily activities.
3. Reduced functioning contributes to anxiety or depression.
4. Psychological distress makes coping and self-management more difficult.
5. Reduced treatment adherence or activity may worsen health and functioning.

This creates a cycle in which physical and psychological difficulties reinforce one another.

**B. The Stress Response**

When a person experiences psychological stress, the brain activates several physiological systems.

These include:

- The sympathetic nervous system.
- The hypothalamic-pituitary-adrenal (HPA) axis.
- Autonomic pathways.
- Neuroendocrine and immune signalling systems.

The sympathetic nervous system can produce:
- Increased heart rate.
- Increased alertness.
- Changes in blood vessel activity.
- Reduced digestive activity during acute stress.

The HPA axis contributes to hormonal stress responses, including cortisol release.

Prolonged or repeated stress may influence sleep, immune regulation, metabolic functioning, and other physiological processes.

**C. The Gut–Brain Axis**

The gut–brain axis refers to the bidirectional communication network between the central nervous system and the gastrointestinal system.

It involves:
- The brain.
- The vagus nerve.
- The autonomic nervous system.
- The enteric nervous system.
- Hormonal signalling.
- Immune pathways.
- Gut microorganisms and their metabolites.

**1. Central Nervous System**

The brain processes emotions, thoughts, stress, and sensory information.

**2. Autonomic Nervous System**

The autonomic nervous system regulates involuntary functions, including:
- Heart rate.
- Digestion.
- Gastrointestinal motility.
- Secretions.

**3. Vagus Nerve**

The vagus nerve is an important communication pathway between the brain and internal organs.

It carries sensory information from several organs and contributes to parasympathetic regulation.

**4. Enteric Nervous System**

The enteric nervous system is a complex network of neurons located within the gastrointestinal tract.

It regulates many digestive functions and communicates with the central nervous system.

**D. Neurotransmitters in the Gut**

The gastrointestinal tract contains a large proportion of the body's serotonin.

Serotonin is involved in regulating gastrointestinal motility, secretion, and sensory signalling.

Dopamine and other neurotransmitter systems are also present in the gastrointestinal tract.

However, gut-produced serotonin and dopamine should not be assumed to directly supply the brain's neurotransmitter stores. Their functions and distribution differ across tissues.

**E. Psychological Stress and Gastrointestinal Symptoms**

Psychological stress can influence:
- Gut motility.
- Visceral sensitivity.
- Gastrointestinal secretion.
- Pain perception.
- Communication between the brain and gut.

This helps explain why stress may worsen symptoms in some patients with Irritable Bowel Syndrome (IBS).

The gut–brain relationship is also being investigated in relation to inflammatory and immune-mediated conditions.

However, stress should not be presented as the sole cause of IBS, inflammatory bowel disease, or skin disorders.

**Clinical takeaway**

The mind and body are not separate systems. They communicate continuously through neural, hormonal, immune, and behavioural pathways.
      `
    },
    {
      id: 'holistic-care',
      heading: '6. Holistic Healthcare: Treating the Whole Person',
      content: `
The central lesson of this topic is that physical and psychological health must be considered together.

A patient with chest pain may require cardiovascular assessment and may also benefit from evaluation of panic symptoms when appropriate.

A patient with diabetes and poor medication adherence may require medication review, practical support, and depression screening.

A patient with persistent physical symptoms may need a coordinated approach involving medical assessment, psychological support, and rehabilitation.

**A practical holistic assessment**

Healthcare professionals should consider five areas:

1. Physical health: What medical condition or symptoms are present?
2. Psychological health: Is anxiety, depression, trauma, or another psychological difficulty contributing?
3. Behaviour: How is the patient coping with treatment and daily activities?
4. Social circumstances: Are family support, finances, work, or living conditions affecting health?
5. Treatment access: Can the patient realistically obtain and follow the recommended care?

**Final takeaway**

Treating physical illness without considering relevant psychological factors may leave important aspects of patient care unaddressed.

Good healthcare recognises the interaction between the mind, body, behaviour, and environment.
      `
    }
  ],

  keyPoints: [
    'Psychological disorders may coexist with physical illnesses and complicate treatment and recovery.',
    'Generalised Anxiety Disorder involves excessive and difficult-to-control worry over an extended period.',
    'A panic attack is an abrupt surge of intense fear that reaches peak intensity within minutes.',
    'Chest pain must be medically assessed before it is attributed to panic or anxiety.',
    'Major Depressive Disorder requires at least five qualifying symptoms over the same two-week period, including depressed mood or anhedonia.',
    'Physical illness can produce symptoms that overlap with depression, making careful assessment important.',
    'Depression may affect motivation, concentration, and medication adherence.',
    'Somatic Symptom Disorder involves distressing physical symptoms and excessive symptom-related thoughts, feelings, or behaviours.',
    'Illness Anxiety Disorder involves persistent preoccupation with having or developing a serious illness.',
    'Functional Neurological Disorder involves genuine neurological symptoms associated with altered nervous system functioning.',
    'FND does not require a history of psychological trauma.',
    'Psychological distress and physical illness can influence one another.',
    'The gut–brain axis involves neural, hormonal, immune, and other communication pathways.',
    'Stress may influence gastrointestinal functioning and symptom perception.',
    'Holistic healthcare considers both physical and psychological needs.'
  ],

  rapid: [
    {
      term: 'Psychological Comorbidity',
      meaning: 'A psychological disorder occurring alongside another medical condition.'
    },
    {
      term: 'GAD',
      meaning: 'Generalised Anxiety Disorder involving persistent and excessive worry.'
    },
    {
      term: 'Panic Attack',
      meaning: 'An abrupt episode of intense fear or discomfort reaching a peak within minutes.'
    },
    {
      term: 'Sympathetic Nervous System',
      meaning: 'Part of the autonomic nervous system involved in the fight-or-flight response.'
    },
    {
      term: 'MDD',
      meaning: 'Major Depressive Disorder.'
    },
    {
      term: 'Anhedonia',
      meaning: 'Reduced ability to experience interest or pleasure.'
    },
    {
      term: 'Learned Helplessness',
      meaning: 'A pattern of reduced perceived control following repeated uncontrollable experiences.'
    },
    {
      term: 'Somatic Symptom Disorder',
      meaning: 'Distressing physical symptoms accompanied by excessive symptom-related thoughts, feelings, or behaviours.'
    },
    {
      term: 'Illness Anxiety Disorder',
      meaning: 'Persistent preoccupation with having or developing a serious illness.'
    },
    {
      term: 'FND',
      meaning: 'Functional Neurological Disorder involving genuine neurological symptoms associated with altered nervous system functioning.'
    },
    {
      term: 'Conversion Disorder',
      meaning: 'An alternative name for Functional Neurological Disorder.'
    },
    {
      term: 'Psychosomatic Interaction',
      meaning: 'The influence of psychological processes on physical functioning and symptoms.'
    },
    {
      term: 'HPA Axis',
      meaning: 'Hypothalamic-pituitary-adrenal system involved in the hormonal stress response.'
    },
    {
      term: 'Vagus Nerve',
      meaning: 'A major nerve involved in communication between the brain and internal organs.'
    },
    {
      term: 'Enteric Nervous System',
      meaning: 'The network of neurons within the gastrointestinal tract.'
    },
    {
      term: 'Gut–Brain Axis',
      meaning: 'Bidirectional communication between the gastrointestinal system and the brain.'
    },
    {
      term: 'Visceral Sensitivity',
      meaning: 'Sensitivity to sensations arising from internal organs.'
    },
    {
      term: 'Holistic Healthcare',
      meaning: 'Care that considers physical, psychological, behavioural, and social factors.'
    }
  ],

  animation: 'psychological-disorders-in-healthcare',

  quiz: [
    {
      question: 'What does psychological comorbidity mean?',
      options: [
        'Two physical diseases occurring together',
        'A psychological disorder occurring alongside another medical condition',
        'A condition caused only by medication',
        'A temporary physical injury'
      ],
      answer: 1,
      explanation:
        'Psychological comorbidity refers to a psychological disorder occurring alongside another medical condition.'
    },
    {
      question: 'Which disorder involves excessive and difficult-to-control worry about multiple areas of life?',
      options: [
        'Panic Disorder',
        'Generalised Anxiety Disorder',
        'Somatic Symptom Disorder',
        'Illness Anxiety Disorder'
      ],
      answer: 1,
      explanation:
        'GAD involves persistent and excessive worry about multiple areas of life.'
    },
    {
      question: 'What is the usual minimum duration of excessive worry required for the adult diagnosis of GAD?',
      options: [
        'One week',
        'One month',
        'Three months',
        'Six months'
      ],
      answer: 3,
      explanation:
        'Adult GAD diagnostic criteria generally require excessive worry occurring more days than not for at least six months.'
    },
    {
      question: 'What characterises a panic attack?',
      options: [
        'Slowly increasing worry over several months',
        'An abrupt surge of intense fear reaching a peak within minutes',
        'Persistent sadness over two weeks',
        'Loss of memory without other symptoms'
      ],
      answer: 1,
      explanation:
        'A panic attack involves an abrupt episode of intense fear or discomfort that reaches peak intensity within minutes.'
    },
    {
      question: 'Which symptom may occur during a panic attack?',
      options: [
        'Palpitations',
        'Hair growth',
        'Improved concentration',
        'Increased bone density'
      ],
      answer: 0,
      explanation:
        'Palpitations, sweating, trembling, breathlessness, and chest discomfort are common panic attack symptoms.'
    },
    {
      question: 'A patient presents with chest pain and sweating. What should clinicians do first?',
      options: [
        'Assume it is anxiety',
        'Immediately diagnose Panic Disorder',
        'Assess for potentially serious medical causes',
        'Ignore the symptoms'
      ],
      answer: 2,
      explanation:
        'Potentially serious causes, including cardiac conditions, must be appropriately assessed before attributing chest pain to panic.'
    },
    {
      question: 'What is the minimum number of symptoms generally required for a major depressive episode?',
      options: [
        'Two',
        'Three',
        'Five',
        'Eight'
      ],
      answer: 2,
      explanation:
        'At least five qualifying symptoms must be present during the same two-week period.'
    },
    {
      question: 'Which symptom must be present for a major depressive episode?',
      options: [
        'Fever',
        'Depressed mood or anhedonia',
        'Chest pain',
        'Memory loss'
      ],
      answer: 1,
      explanation:
        'At least one of the two core symptoms, depressed mood or markedly reduced interest or pleasure, must be present.'
    },
    {
      question: 'What does anhedonia mean?',
      options: [
        'Excessive hunger',
        'Reduced interest or pleasure',
        'Increased energy',
        'Fear of heights'
      ],
      answer: 1,
      explanation:
        'Anhedonia refers to markedly reduced interest or pleasure in activities.'
    },
    {
      question: 'Why can depression be difficult to identify in patients with serious physical illnesses?',
      options: [
        'Depression never occurs with physical illness',
        'Physical illness can produce overlapping symptoms such as fatigue and sleep disturbance',
        'Depression has no physical symptoms',
        'All patients with chronic illness have depression'
      ],
      answer: 1,
      explanation:
        'Physical illnesses may produce symptoms that overlap with depressive symptoms, requiring careful clinical assessment.'
    },
    {
      question: 'How can depression affect medication adherence?',
      options: [
        'It always improves motivation',
        'It may reduce motivation and concentration',
        'It eliminates adverse effects',
        'It makes medication unnecessary'
      ],
      answer: 1,
      explanation:
        'Depression may interfere with motivation, concentration, energy, and the ability to maintain treatment routines.'
    },
    {
      question: 'Which condition involves distressing physical symptoms and excessive symptom-related thoughts or behaviours?',
      options: [
        'Somatic Symptom Disorder',
        'Panic Attack',
        'Type A personality',
        'GAD'
      ],
      answer: 0,
      explanation:
        'Somatic Symptom Disorder involves distressing physical symptoms accompanied by excessive thoughts, feelings, or behaviours related to them.'
    },
    {
      question: 'Are physical symptoms in Somatic Symptom Disorder necessarily imaginary?',
      options: [
        'Yes',
        'No, the symptoms are genuine experiences',
        'Only in older adults',
        'Only when investigations are abnormal'
      ],
      answer: 1,
      explanation:
        'Patients experience genuine symptoms. The diagnosis concerns the excessive psychological response associated with those symptoms.'
    },
    {
      question: 'Which disorder involves persistent fear of having or developing a serious illness, often with mild or absent physical symptoms?',
      options: [
        'Illness Anxiety Disorder',
        'Major Depressive Disorder',
        'Panic Disorder',
        'Functional Neurological Disorder'
      ],
      answer: 0,
      explanation:
        'Illness Anxiety Disorder involves persistent preoccupation with serious illness despite absent or mild somatic symptoms.'
    },
    {
      question: 'What is another name for Functional Neurological Disorder?',
      options: [
        'Generalised Anxiety Disorder',
        'Conversion Disorder',
        'Somatic Depression',
        'Panic Disorder'
      ],
      answer: 1,
      explanation:
        'Functional Neurological Disorder is also known as Conversion Disorder.'
    },
    {
      question: 'Which statement about Functional Neurological Disorder is correct?',
      options: [
        'Symptoms are deliberately produced in every patient',
        'A history of trauma is required for diagnosis',
        'It involves genuine neurological symptoms associated with altered nervous system functioning',
        'It is simply imagined illness'
      ],
      answer: 2,
      explanation:
        'FND is a genuine neurological condition. Psychological trauma is not required for diagnosis.'
    },
    {
      question: 'Which nerve is an important communication pathway between the brain and gastrointestinal tract?',
      options: [
        'Optic nerve',
        'Vagus nerve',
        'Femoral nerve',
        'Sciatic nerve'
      ],
      answer: 1,
      explanation:
        'The vagus nerve is an important component of bidirectional brain–gut communication.'
    },
    {
      question: 'Where is the enteric nervous system primarily located?',
      options: [
        'Heart',
        'Gastrointestinal tract',
        'Lungs',
        'Kidneys'
      ],
      answer: 1,
      explanation:
        'The enteric nervous system is a network of neurons within the gastrointestinal tract.'
    },
    {
      question: 'What does the gut–brain axis describe?',
      options: [
        'Only digestion',
        'Only hormone production',
        'Bidirectional communication between the gut and brain',
        'Communication between the heart and lungs'
      ],
      answer: 2,
      explanation:
        'The gut–brain axis includes neural, hormonal, immune, and other pathways connecting the gastrointestinal system and brain.'
    },
    {
      question: 'Which system plays a major role in the hormonal stress response?',
      options: [
        'HPA axis',
        'Visual pathway',
        'Renal filtration system',
        'Skeletal system'
      ],
      answer: 0,
      explanation:
        'The hypothalamic-pituitary-adrenal axis is an important component of the body’s hormonal stress response.'
    },
    {
      question: 'How may psychological stress influence IBS symptoms?',
      options: [
        'By changing gut motility and visceral sensitivity',
        'By permanently stopping digestion',
        'By eliminating intestinal nerves',
        'By preventing all gastrointestinal secretions'
      ],
      answer: 0,
      explanation:
        'Stress can influence gastrointestinal motility, visceral sensitivity, and brain–gut signalling.'
    },
    {
      question: 'What is the most appropriate clinical response to a patient with unexplained physical symptoms?',
      options: [
        'Tell the patient that symptoms are imaginary',
        'Dismiss the symptoms',
        'Validate symptoms, assess appropriately, and explain the diagnosis',
        'Avoid further clinical communication'
      ],
      answer: 2,
      explanation:
        'Patients should be treated respectfully, with appropriate assessment and clear communication.'
    },
    {
      question: 'What is the central principle of holistic healthcare?',
      options: [
        'Treating only physical symptoms',
        'Treating only psychological symptoms',
        'Considering physical, psychological, behavioural, and social factors',
        'Avoiding communication with patients'
      ],
      answer: 2,
      explanation:
        'Holistic healthcare considers the whole person and the interaction of multiple health-related factors.'
    }
  ]
};

export const lessons = [psychologicalDisordersInHealthcare];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default psychologicalDisordersInHealthcare;
