// IllnessPerceptionAndPain.js

export const illnessPerceptionAndPain = {
  id: 'illness-perception-and-pain',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-28',
  addedOrder: 20,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'The Psychology of Pain: How the Mind Shapes Physical Suffering',
  subtitle: 'Understanding illness perception, Gate Control Theory, pain catastrophizing, and the fear-avoidance cycle',
  level: 'Beginner to Intermediate',
  time: '18–22 min',
  description:
    'Discover why patients with similar physical injuries can experience very different levels of pain and disability. Explore illness representations, psychological pain modulation, catastrophizing, and adaptive coping.',

  video: {
    youtubeId: '3ZqlwMOAP_E',
    title: 'The Psychology of Pain: How the Mind Shapes Physical Suffering'
  },

  stepsTitle: 'Five-Stage Illness Perception & Pain Psychology Sequence',
  stepsIcon: '🩹',
  steps: [
    {
      title: 'Pathology vs Illness',
      description:
        'Understand the difference between objective biological damage and the subjective experience of living with a health condition.'
    },
    {
      title: 'Illness Perception Model',
      description:
        'Explore how patients develop mental representations of illness through identity, cause, timeline, consequences, and controllability.'
    },
    {
      title: 'Gate Control Theory of Pain',
      description:
        'Understand how sensory signals and descending brain pathways modulate pain transmission in the spinal cord.'
    },
    {
      title: 'Pain Catastrophizing',
      description:
        'Learn how rumination, magnification, and helplessness can intensify pain-related distress.'
    },
    {
      title: 'Fear-Avoidance Cycle and Adaptive Coping',
      description:
        'Understand how fear-driven inactivity may contribute to disability and how appropriate coping and rehabilitation can help.'
    }
  ],

  frameworks: [
    {
      title: 'Pathology vs Illness',
      description:
        'The distinction between objective biological abnormalities and the subjective experience of disease.',
      items: [
        {
          title: 'Pathology',
          description:
            'The underlying biological or structural abnormality, such as tissue damage, inflammation, or a ruptured intervertebral disc.'
        },
        {
          title: 'Illness Experience',
          description:
            'The personal experience of symptoms, distress, limitations, emotions, and changes in daily life.'
        }
      ]
    },
    {
      title: 'Leventhal’s Common-Sense Model of Self-Regulation',
      description:
        'A framework explaining how people form cognitive and emotional representations of illness and use them to guide coping behaviour.',
      items: [
        {
          title: 'Identity',
          description:
            'The illness label and the symptoms that a person associates with the condition.'
        },
        {
          title: 'Cause',
          description:
            'The person’s beliefs about what caused the illness.'
        },
        {
          title: 'Timeline',
          description:
            'The person’s belief about how long the condition will last.'
        },
        {
          title: 'Consequences',
          description:
            'The expected effects of the illness on physical, emotional, and social functioning.'
        },
        {
          title: 'Controllability',
          description:
            'The person’s beliefs about whether the illness can be controlled or cured through treatment or personal actions.'
        }
      ]
    },
    {
      title: 'Gate Control Theory of Pain',
      description:
        'Developed by Ronald Melzack and Patrick Wall, this theory explains how pain transmission is modulated within the spinal cord.',
      items: [
        {
          title: 'Small-Diameter Nerve Fibres',
          description:
            'A-delta and C fibres carry nociceptive information from peripheral tissues toward the spinal cord.'
        },
        {
          title: 'Large-Diameter Nerve Fibres',
          description:
            'A-beta fibres carry information associated with touch and other non-nociceptive sensations and can influence spinal pain processing.'
        },
        {
          title: 'Spinal Dorsal Horn',
          description:
            'An important site where incoming sensory signals are processed and modulated.'
        },
        {
          title: 'Descending Modulation',
          description:
            'Signals from the brain can influence spinal pain transmission through inhibitory and facilitatory pathways.'
        }
      ]
    },
    {
      title: 'Pain Catastrophizing',
      description:
        'A pattern of exaggerated negative thinking and emotional responses related to actual or anticipated pain.',
      items: [
        {
          title: 'Rumination',
          description:
            'Repeatedly thinking about pain and finding it difficult to shift attention away from it.'
        },
        {
          title: 'Magnification',
          description:
            'Exaggerating the seriousness or threatening nature of pain and its possible consequences.'
        },
        {
          title: 'Helplessness',
          description:
            'Feeling unable to control pain or cope effectively with its effects.'
        }
      ]
    },
    {
      title: 'Fear-Avoidance Model',
      description:
        'A framework explaining how pain-related fear can contribute to avoidance, inactivity, physical deconditioning, and disability.',
      items: [
        {
          title: 'Pain Experience',
          description:
            'An individual experiences pain following injury or illness.'
        },
        {
          title: 'Threat Interpretation',
          description:
            'The person interprets pain as a sign of serious danger or further injury.'
        },
        {
          title: 'Fear and Avoidance',
          description:
            'The individual avoids movement and activities because of anticipated pain or harm.'
        },
        {
          title: 'Physical Deconditioning',
          description:
            'Prolonged inactivity may contribute to reduced strength, endurance, and functional capacity.'
        },
        {
          title: 'Increased Disability',
          description:
            'Reduced activity and persistent distress may reinforce pain-related limitations.'
        }
      ]
    }
  ],

  sections: [
    {
      id: 'pathology-vs-illness',
      heading: '1. Pathology vs Illness: Why the Same Injury Can Feel Different',
      content: `
Imagine two patients entering a clinic with lower back pain.

Both undergo MRI scans. Their scans show similar disc abnormalities affecting the same anatomical region.

However, their daily lives are very different.

**Patient A**
- Continues working.
- Participates in family activities.
- Experiences discomfort but manages daily activities.
- Uses appropriate coping strategies.

**Patient B**
- Experiences severe pain-related distress.
- Avoids most physical activities.
- Has difficulty working.
- Develops depressive symptoms and significant functional limitations.

Why can two patients with similar imaging findings have such different experiences?

This introduces an important distinction in healthcare psychology.

**A. Pathology**

Pathology refers to the objective biological abnormality or structural damage.

Examples include:
- A ruptured intervertebral disc.
- Tissue inflammation.
- A fracture.
- Nerve compression.
- Joint degeneration.

**B. Illness Experience**

Illness refers to the subjective experience of living with a health condition.

It includes:
- Pain intensity.
- Emotional distress.
- Fear and anxiety.
- Functional limitations.
- Personal beliefs about the condition.
- Effects on work and relationships.

**Why is this distinction important?**

Imaging findings and tissue abnormalities do not always correspond directly to the severity of a person's pain or disability.

For example, some individuals have degenerative changes on spinal imaging without significant symptoms. Others experience substantial pain and functional limitations.

Pain is not simply a direct measurement of tissue damage.

It is a complex experience influenced by biological, psychological, and social factors.

**The brain is an active pain-processing system**

The brain receives sensory information and processes it in the context of:
- Previous experiences.
- Emotional state.
- Attention.
- Expectations.
- Perceived threat.
- Environmental circumstances.

The brain also sends signals back down to the spinal cord that can increase or decrease pain transmission.

**Clinical takeaway**

A scan provides important information about physical structures, but it does not tell the complete story of a patient's pain experience.
      `
    },
    {
      id: 'illness-perception',
      heading: '2. Illness Perception: How Patients Build a Mental Map',
      content: `
When a person experiences a physical symptom, the brain attempts to understand what is happening.

For example, a person suddenly experiences lower back pain.

They may immediately ask:
- What is causing this pain?
- Is it serious?
- Will it become permanent?
- Will I be able to work?
- Can treatment help?

These questions contribute to the person's mental representation of illness.

Psychologist Howard Leventhal and colleagues developed the **Common-Sense Model of Self-Regulation**, which explains how people form cognitive and emotional representations of illness and use them to guide coping behaviour.

The model identifies five commonly discussed cognitive dimensions.

**1. Identity**

Identity refers to the illness label and symptoms associated with the condition.

Example:
A patient identifies lower back pain as a possible sign of a slipped disc.

The patient's understanding of symptoms may be accurate or inaccurate.

**2. Cause**

Cause refers to what the patient believes produced the illness.

Possible explanations include:
- Injury.
- Infection.
- Genetics.
- Lifestyle.
- Ageing.
- Stress.

Example:
A patient may believe that all back pain is caused by permanent spinal damage, even when the clinical assessment suggests otherwise.

**3. Timeline**

Timeline refers to the expected duration of the illness.

Patients may believe that an illness is:
- Acute: Short-term.
- Chronic: Long-term or persistent.
- Cyclical: Characterised by recurring episodes.

Example:
A patient with hypertension may assume that medication is required only while headaches are present.

However, hypertension is frequently asymptomatic and may require ongoing management.

An incorrect understanding of the timeline can contribute to inappropriate treatment decisions.

**4. Consequences**

Consequences refer to the expected effects of the condition on life.

Patients may worry about:
- Disability.
- Loss of employment.
- Dependence on family.
- Financial problems.
- Reduced independence.
- Future complications.

These beliefs can influence emotional distress and treatment decisions.

**5. Controllability or Cure**

This dimension concerns whether the patient believes the condition can be controlled or cured.

Patients may consider:
- Personal lifestyle changes.
- Medication.
- Surgery.
- Rehabilitation.
- Medical supervision.

Example:
A patient with chronic back pain may believe that nothing can improve their condition.

This belief may reduce motivation to participate in rehabilitation.

**Emotional Representation**

Alongside cognitive beliefs, patients develop emotional responses such as:
- Fear.
- Anxiety.
- Anger.
- Sadness.
- Frustration.

These emotional responses interact with illness beliefs and coping behaviours.

**Clinical application**

Healthcare professionals should explore both what the patient thinks about the illness and how the patient feels about it.

A useful assessment includes:
- What do you think is causing your symptoms?
- How long do you think this condition will last?
- What concerns you most about it?
- How much control do you feel you have?
- What do you believe treatment can achieve?

**Key point**

An inaccurate illness representation can lead to inappropriate coping behaviour, while accurate information and supportive communication may help patients develop more adaptive responses.
      `
    },
    {
      id: 'gate-control',
      heading: '3. Gate Control Theory: How the Brain Modulates Pain',
      content: `
One of the most influential explanations of pain modulation is the **Gate Control Theory of Pain**, proposed by Ronald Melzack and Patrick Wall in 1965.

The theory explains how sensory information is processed and modulated in the spinal cord before reaching higher brain centres.

**A. The Spinal Pain Gate**

An important location for pain modulation is the dorsal horn of the spinal cord.

Sensory information from peripheral tissues travels through different types of nerve fibres.

**B. Small-Diameter Fibres**

Two important types of nociceptive fibres are:

1. A-delta fibres:
   - Thinly myelinated.
   - Conduct relatively fast.
   - Often associated with sharp, well-localised pain.

2. C fibres:
   - Unmyelinated.
   - Conduct more slowly.
   - Often associated with dull, aching, or burning pain.

These fibres transmit information associated with potentially harmful stimuli.

**C. Large-Diameter Fibres**

A-beta fibres are large-diameter, myelinated sensory fibres.

They carry information associated with:
- Touch.
- Pressure.
- Vibration.

Their activity can influence spinal pain processing.

For example, rubbing an area after accidentally bumping it may provide some temporary pain relief.

This is partly explained by the interaction between different sensory inputs in the spinal cord.

**D. Descending Pain Modulation**

The brain does not simply receive pain signals passively.

It can send descending signals that influence pain processing in the spinal cord.

These pathways may:
- Inhibit pain transmission.
- Facilitate pain transmission.
- Change the sensitivity of pain-processing circuits.

Emotional distress, attention, expectations, and previous experiences can influence these processes.

**E. Why Anxiety Can Increase Pain**

Consider a patient with chronic back pain.

The patient believes that every painful movement is damaging the spine further.

This belief creates:
- Fear.
- Increased attention to pain.
- Muscle guarding.
- Avoidance of movement.
- Greater distress.

These factors can contribute to increased pain sensitivity and disability.

Psychological factors can therefore alter pain processing through real biological pathways.

**Important scientific clarification**

The spinal pain gate is a theoretical and physiological model, not a literal mechanical door.

Anxiety does not simply force the gate permanently open, and positive thinking does not guarantee that it closes.

Pain modulation involves complex excitatory and inhibitory neural mechanisms.

**Clinical takeaway**

Pain is a biological experience influenced by both incoming sensory information and descending brain activity.
      `
    },
    {
      id: 'pain-catastrophizing',
      heading: '4. Pain Catastrophizing: When Thoughts Amplify Suffering',
      content: `
Pain catastrophizing is a pattern of exaggerated negative thinking and emotional responses associated with actual or anticipated pain.

It may increase pain-related distress and interfere with coping.

Researchers commonly describe three components.

**1. Rumination**

Rumination means repeatedly thinking about pain.

Examples:
- Why is this pain still happening?
- What if it never goes away?
- I cannot stop thinking about my symptoms.

The person finds it difficult to shift attention away from pain.

**2. Magnification**

Magnification involves exaggerating the perceived threat associated with pain.

Examples:
- This pain must mean my spine is permanently damaged.
- Any movement will make the injury worse.
- I may become completely disabled.

The individual may interpret ordinary discomfort as evidence of serious harm.

**3. Helplessness**

Helplessness involves feeling unable to control pain or cope with its consequences.

Examples:
- Nothing will ever help me.
- I cannot manage this condition.
- My life will never return to normal.

**How catastrophizing influences pain**

Pain catastrophizing may contribute to:
- Increased pain-related fear.
- Heightened attention to symptoms.
- Emotional distress.
- Avoidance of movement.
- Reduced participation in rehabilitation.
- Functional limitations.

It is important to remember that these reactions are not deliberate choices or evidence that the patient is exaggerating pain.

**Clinical application**

Healthcare professionals can help patients:
- Identify unhelpful assumptions.
- Understand the condition accurately.
- Develop realistic treatment expectations.
- Set achievable activity goals.
- Learn coping strategies.
- Participate in appropriate rehabilitation.

**Key point**

The aim is not to tell patients that their pain is imaginary. It is to help them understand pain and develop more effective ways to manage it.
      `
    },
    {
      id: 'fear-avoidance',
      heading: '5. Fear-Avoidance Model: The Cycle of Pain and Disability',
      content: `
The Fear-Avoidance Model explains how pain-related fear can contribute to persistent disability.

It is particularly important in understanding some patients with chronic musculoskeletal pain.

**Step 1: Pain Experience**

A person experiences pain after an injury or physical condition.

Example:
A patient develops lower back pain after lifting a heavy object.

**Step 2: Threat Interpretation**

The patient interprets pain as evidence of serious damage.

Example:
Every episode of discomfort is interpreted as a sign that the spine is deteriorating.

**Step 3: Fear and Anxiety**

The person becomes increasingly afraid of:
- Bending.
- Walking.
- Lifting.
- Exercise.
- Returning to work.

**Step 4: Avoidance Behaviour**

To prevent anticipated pain or injury, the patient begins avoiding movement and everyday activities.

**Step 5: Reduced Physical Activity**

Prolonged inactivity may contribute to:
- Reduced muscle strength.
- Reduced endurance.
- Joint stiffness.
- Reduced physical confidence.
- Physical deconditioning.

**Step 6: Functional Limitations**

The patient may experience increasing difficulty performing normal activities.

They may also develop:
- Social withdrawal.
- Depressive symptoms.
- Sleep disturbance.
- Reduced work participation.

**Step 7: Reinforcement of the Cycle**

Reduced functioning and increased distress may reinforce the belief that movement is dangerous.

The person becomes increasingly fearful and avoids even more activity.

This can create a self-reinforcing cycle of pain-related fear and disability.

**The Fear-Avoidance Cycle**

Pain → Threat interpretation → Fear → Avoidance → Inactivity → Deconditioning → Functional limitation → Increased distress.

Not every patient follows this cycle, and inactivity is not the only explanation for persistent pain.

**Clinical importance**

Healthcare professionals should distinguish between:
- Appropriate protection during acute injury.
- Unnecessary or prolonged avoidance after the body is medically ready for safe activity.

The goal is to encourage safe, graded movement based on appropriate clinical assessment.
      `
    },
    {
      id: 'adaptive-coping',
      heading: '6. Adaptive Coping: Breaking the Pain–Fear Cycle',
      content: `
Consider the two patients introduced at the beginning of this lesson.

Both have similar MRI findings, but their experiences are different.

Patient A develops a more adaptive understanding of the condition.

Patient B becomes increasingly fearful of movement and develops avoidance behaviours.

The difference is not simply positive thinking versus negative thinking.

It may involve several interacting factors, including:
- Previous pain experiences.
- Emotional health.
- Social support.
- Work conditions.
- Access to treatment.
- Expectations about recovery.
- Physical fitness.
- Appropriate coping resources.

**A. Developing an Accurate Illness Representation**

Patients should understand:
- What the diagnosis means.
- What the investigations show.
- What the findings do not necessarily prove.
- Which activities are safe.
- What treatment can realistically achieve.

**B. Cognitive Behavioural Strategies**

Cognitive behavioural approaches may help patients identify and modify unhelpful pain-related beliefs.

Examples include:
- Challenging catastrophic assumptions.
- Reducing excessive threat interpretations.
- Developing realistic expectations.
- Learning coping strategies.
- Improving confidence in daily activities.

**C. Graded Activity and Rehabilitation**

Appropriate rehabilitation may involve gradually increasing activity according to individual assessment and tolerance.

Examples include:
- Gentle mobility exercises.
- Progressive strengthening.
- Walking programmes.
- Functional movement training.
- Return-to-work planning.

**D. Emotional Support**

Psychological support may help patients manage:
- Anxiety.
- Depression.
- Frustration.
- Fear of movement.
- Loss of confidence.

**E. Multidisciplinary Pain Management**

Persistent pain may require coordinated care involving:
- Physicians.
- Physiotherapists.
- Psychologists.
- Pain specialists.
- Occupational therapists.
- Other relevant healthcare professionals.

**Final clinical message**

Modern pain management recognises that biological pathology and subjective illness experience are related but not identical.

A patient may have persistent pain even when structural healing has occurred, and a structural abnormality does not always predict the level of pain.

The goal is to reduce suffering, improve function, and support meaningful participation in daily life.

**Final takeaway**

Understanding pain means understanding more than the injured tissue. It means understanding the nervous system, the patient's beliefs, emotional responses, behaviour, and environment.
      `
    }
  ],

  keyPoints: [
    'Pathology refers to objective biological abnormalities, while illness describes the subjective experience of living with a health condition.',
    'Patients with similar imaging findings may experience different levels of pain and disability.',
    'Pain is a complex sensory and emotional experience influenced by biological, psychological, and social factors.',
    'Leventhal’s Common-Sense Model explains how people form cognitive and emotional representations of illness.',
    'The five commonly discussed cognitive illness dimensions are identity, cause, timeline, consequences, and controllability.',
    'The Gate Control Theory was developed by Ronald Melzack and Patrick Wall.',
    'The dorsal horn of the spinal cord is an important site for modulation of incoming pain-related information.',
    'A-delta and C fibres carry nociceptive information.',
    'A-beta fibres carry touch-related information and can influence spinal pain processing.',
    'Descending brain pathways can inhibit or facilitate pain transmission.',
    'Pain catastrophizing involves rumination, magnification, and helplessness.',
    'Pain-related fear may lead to avoidance of movement and everyday activities.',
    'Prolonged inactivity may contribute to physical deconditioning and functional limitations.',
    'The fear-avoidance model helps explain some patterns of persistent pain and disability.',
    'Adaptive coping may involve education, cognitive behavioural strategies, graded activity, and rehabilitation.',
    'The objective of pain management is to improve function and quality of life, not simply eliminate every pain sensation.'
  ],

  rapid: [
    {
      term: 'Pathology',
      meaning: 'Objective biological or structural abnormality.'
    },
    {
      term: 'Illness Experience',
      meaning: 'The subjective experience of symptoms, distress, and functional limitations.'
    },
    {
      term: 'Illness Perception',
      meaning: 'A person’s cognitive and emotional understanding of their illness.'
    },
    {
      term: 'Leventhal Model',
      meaning: 'Common-Sense Model of Self-Regulation explaining illness representations and coping.'
    },
    {
      term: 'Identity',
      meaning: 'The illness label and associated symptoms.'
    },
    {
      term: 'Cause',
      meaning: 'The perceived reason for the illness.'
    },
    {
      term: 'Timeline',
      meaning: 'The expected duration of the illness.'
    },
    {
      term: 'Consequences',
      meaning: 'The expected effects of the illness on life.'
    },
    {
      term: 'Controllability',
      meaning: 'Beliefs about whether the illness can be controlled or cured.'
    },
    {
      term: 'Gate Control Theory',
      meaning: 'Theory explaining modulation of pain transmission in the spinal cord.'
    },
    {
      term: 'Ronald Melzack',
      meaning: 'Researcher who developed Gate Control Theory with Patrick Wall.'
    },
    {
      term: 'Patrick Wall',
      meaning: 'Researcher who developed Gate Control Theory with Ronald Melzack.'
    },
    {
      term: 'Dorsal Horn',
      meaning: 'Region of the spinal cord involved in processing and modulation of sensory information.'
    },
    {
      term: 'A-Delta Fibres',
      meaning: 'Thinly myelinated nociceptive fibres associated with relatively fast pain transmission.'
    },
    {
      term: 'C Fibres',
      meaning: 'Unmyelinated nociceptive fibres associated with slower pain transmission.'
    },
    {
      term: 'A-Beta Fibres',
      meaning: 'Large sensory fibres carrying touch-related information.'
    },
    {
      term: 'Descending Modulation',
      meaning: 'Brain-to-spinal-cord signalling that can inhibit or facilitate pain transmission.'
    },
    {
      term: 'Pain Catastrophizing',
      meaning: 'Exaggerated negative thinking and emotional responses related to pain.'
    },
    {
      term: 'Rumination',
      meaning: 'Repeatedly thinking about pain.'
    },
    {
      term: 'Magnification',
      meaning: 'Exaggerating the perceived threat of pain.'
    },
    {
      term: 'Helplessness',
      meaning: 'Feeling unable to cope with or control pain.'
    },
    {
      term: 'Fear-Avoidance Model',
      meaning: 'Model explaining how pain-related fear and avoidance can contribute to disability.'
    },
    {
      term: 'Deconditioning',
      meaning: 'Loss of physical fitness and functional capacity associated with reduced activity.'
    },
    {
      term: 'Graded Activity',
      meaning: 'A progressive approach to increasing physical activity according to an individual plan.'
    },
    {
      term: 'Adaptive Coping',
      meaning: 'Strategies that support effective management of pain and daily functioning.'
    }
  ],

  animation: 'illness-perception-and-pain',

  quiz: [
    {
      question: 'What does pathology refer to?',
      options: [
        'The subjective experience of pain',
        'Objective biological or structural abnormalities',
        'Emotional reactions only',
        'Social relationships'
      ],
      answer: 1,
      explanation:
        'Pathology refers to the underlying biological or structural abnormality.'
    },
    {
      question: 'What does illness experience primarily describe?',
      options: [
        'Only MRI findings',
        'The subjective experience of living with a condition',
        'Only genetic abnormalities',
        'Only laboratory results'
      ],
      answer: 1,
      explanation:
        'Illness describes the personal experience of symptoms, distress, and limitations.'
    },
    {
      question: 'Can two patients with similar MRI findings experience different levels of pain?',
      options: [
        'No, pain must always be identical',
        'Yes, pain is influenced by multiple factors',
        'Only in children',
        'Only when MRI scans are incorrect'
      ],
      answer: 1,
      explanation:
        'Pain is influenced by biological, psychological, and social factors, not imaging findings alone.'
    },
    {
      question: 'Who developed the Common-Sense Model of Self-Regulation?',
      options: [
        'Carl Rogers',
        'Howard Leventhal and colleagues',
        'Sigmund Freud',
        'Ivan Pavlov'
      ],
      answer: 1,
      explanation:
        'Howard Leventhal and colleagues developed the Common-Sense Model of Self-Regulation.'
    },
    {
      question: 'Which of the following is one of the five cognitive dimensions of illness representation?',
      options: [
        'Identity',
        'Intelligence',
        'Extroversion',
        'Conscientiousness'
      ],
      answer: 0,
      explanation:
        'Identity, cause, timeline, consequences, and controllability are the five commonly discussed cognitive dimensions.'
    },
    {
      question: 'What does the timeline dimension describe?',
      options: [
        'The cause of illness',
        'The expected duration of illness',
        'The severity of pain only',
        'The patient’s personality'
      ],
      answer: 1,
      explanation:
        'Timeline refers to whether the patient believes the illness is acute, chronic, or cyclical.'
    },
    {
      question: 'Which model explains modulation of pain transmission in the spinal cord?',
      options: [
        'Health Belief Model',
        'Gate Control Theory',
        'Big Five Model',
        'Theory of Planned Behaviour'
      ],
      answer: 1,
      explanation:
        'Gate Control Theory explains how spinal mechanisms modulate pain-related sensory transmission.'
    },
    {
      question: 'Who developed Gate Control Theory?',
      options: [
        'Melzack and Wall',
        'Rogers and Maslow',
        'Watson and Skinner',
        'Leventhal and Beck'
      ],
      answer: 0,
      explanation:
        'Ronald Melzack and Patrick Wall proposed Gate Control Theory in 1965.'
    },
    {
      question: 'Where is an important spinal site for pain modulation?',
      options: [
        'Cerebellum',
        'Dorsal horn',
        'Optic nerve',
        'Frontal sinus'
      ],
      answer: 1,
      explanation:
        'The dorsal horn of the spinal cord is an important location for processing and modulation of incoming sensory information.'
    },
    {
      question: 'Which fibres are associated with relatively fast, sharp nociceptive signals?',
      options: [
        'A-beta fibres',
        'A-delta fibres',
        'Motor fibres',
        'Optic fibres'
      ],
      answer: 1,
      explanation:
        'A-delta fibres are thinly myelinated and conduct nociceptive signals relatively quickly.'
    },
    {
      question: 'Which fibres are unmyelinated and conduct nociceptive information relatively slowly?',
      options: [
        'A-beta fibres',
        'A-delta fibres',
        'C fibres',
        'Motor fibres'
      ],
      answer: 2,
      explanation:
        'C fibres are unmyelinated nociceptive fibres associated with slower pain transmission.'
    },
    {
      question: 'What type of sensation is primarily carried by A-beta fibres?',
      options: [
        'Touch and pressure',
        'Vision',
        'Smell',
        'Taste'
      ],
      answer: 0,
      explanation:
        'A-beta fibres carry large-fibre sensory information associated with touch and pressure.'
    },
    {
      question: 'What is descending pain modulation?',
      options: [
        'Signals travelling from the spinal cord to the skin only',
        'Brain-to-spinal-cord pathways influencing pain transmission',
        'Movement of bones',
        'Muscle growth'
      ],
      answer: 1,
      explanation:
        'Descending pathways from the brain can inhibit or facilitate pain transmission in the spinal cord.'
    },
    {
      question: 'Which three components are commonly associated with pain catastrophizing?',
      options: [
        'Rumination, magnification, and helplessness',
        'Identity, cause, and timeline',
        'Memory, intelligence, and learning',
        'Openness, agreeableness, and extraversion'
      ],
      answer: 0,
      explanation:
        'Pain catastrophizing commonly includes rumination, magnification, and helplessness.'
    },
    {
      question: 'What does rumination mean in pain catastrophizing?',
      options: [
        'Ignoring pain',
        'Repeatedly thinking about pain',
        'Increasing muscle strength',
        'Avoiding medication'
      ],
      answer: 1,
      explanation:
        'Rumination refers to persistent and repetitive thinking about pain.'
    },
    {
      question: 'What does magnification mean?',
      options: [
        'Underestimating symptoms',
        'Exaggerating the perceived threat of pain',
        'Improving physical fitness',
        'Reducing anxiety'
      ],
      answer: 1,
      explanation:
        'Magnification involves exaggerating the seriousness or threatening nature of pain.'
    },
    {
      question: 'Which model explains how fear of pain may contribute to avoidance and disability?',
      options: [
        'Fear-Avoidance Model',
        'Health Belief Model',
        'OCEAN Framework',
        'Classical Conditioning only'
      ],
      answer: 0,
      explanation:
        'The Fear-Avoidance Model describes how pain-related fear can contribute to avoidance and functional limitations.'
    },
    {
      question: 'What may happen after prolonged avoidance of physical activity?',
      options: [
        'Improved endurance automatically',
        'Physical deconditioning',
        'Permanent elimination of pain',
        'Increased muscle strength automatically'
      ],
      answer: 1,
      explanation:
        'Prolonged inactivity may contribute to reduced strength, endurance, and functional capacity.'
    },
    {
      question: 'Why can pain-related fear become self-reinforcing?',
      options: [
        'Fear always repairs tissue',
        'Avoidance may reduce activity and confidence, reinforcing the belief that movement is dangerous',
        'Pain is entirely imaginary',
        'MRI findings always become worse'
      ],
      answer: 1,
      explanation:
        'Avoidance and reduced activity may contribute to deconditioning and reinforce pain-related fear.'
    },
    {
      question: 'What is an appropriate approach to chronic pain rehabilitation?',
      options: [
        'Avoid all physical activity permanently',
        'Encourage unsafe movements',
        'Use individually appropriate graded activity and rehabilitation',
        'Ignore the patient’s symptoms'
      ],
      answer: 2,
      explanation:
        'Graded activity and rehabilitation can help improve function when appropriately planned and clinically indicated.'
    },
    {
      question: 'Which statement about pain is most accurate?',
      options: [
        'Pain is always proportional to tissue damage',
        'Pain is entirely psychological',
        'Pain is a complex experience influenced by biological, psychological, and social factors',
        'Pain can only be measured through MRI'
      ],
      answer: 2,
      explanation:
        'Pain is a complex sensory and emotional experience influenced by multiple interacting factors.'
    },
    {
      question: 'What is the main goal of adaptive coping in chronic pain?',
      options: [
        'Guarantee immediate elimination of all pain',
        'Improve pain management, function, and quality of life',
        'Avoid every activity',
        'Ignore medical advice'
      ],
      answer: 1,
      explanation:
        'Adaptive coping aims to reduce suffering and improve everyday functioning and quality of life.'
    }
  ]
};

export const lessons = [illnessPerceptionAndPain];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default illnessPerceptionAndPain;
