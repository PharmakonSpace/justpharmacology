// HealthMotivationAndBehaviorChange.js

export const healthMotivationAndBehaviorChange = {
  id: 'health-motivation-and-behavior-change',
  isNew: true,
  isLatest: true,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-28',
  addedOrder: 21,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'Psychology of Health Motivation: From Intention to Action',
  subtitle: 'Understand five major psychological theories explaining health motivation, self-efficacy, fear, and the intention–behaviour gap',
  level: 'Intermediate',
  time: '20–25 min',
  description:
    'Explore why people sometimes fail to adopt healthy behaviours despite knowing their benefits. Learn how basic needs, intrinsic motivation, self-efficacy, protection motivation, and action planning influence health-related decisions and long-term behaviour change.',

  video: {
    youtubeId: 'f20VY-rPXBU',
    title: 'Psychology of Health Motivation: Understanding Behaviour Change'
  },

  stepsTitle: 'Five-Stage Health Motivation & Behaviour Change Sequence',
  stepsIcon: '🚀',
  steps: [
    {
      title: 'Foundations of Health Motivation',
      description:
        'Understand how basic physiological, safety, belonging, and psychological needs may influence an individual’s ability to prioritise health.'
    },
    {
      title: 'Finding Intrinsic Motivation',
      description:
        'Explore Self-Determination Theory and the importance of autonomy, competence, and relatedness in sustaining healthy behaviour.'
    },
    {
      title: 'Building Self-Efficacy',
      description:
        'Understand how confidence in one’s ability to perform a behaviour influences initiation, persistence, and recovery after setbacks.'
    },
    {
      title: 'Understanding Fear and Health Decisions',
      description:
        'Explore Protection Motivation Theory and how threat appraisal and coping appraisal influence protective health behaviour.'
    },
    {
      title: 'Bridging the Intention–Behaviour Gap',
      description:
        'Learn how the Health Action Process Approach, action planning, coping planning, and implementation intentions help convert intentions into action.'
    }
  ],

  frameworks: [
    {
      title: 'Maslow’s Hierarchy of Needs',
      description:
        'A framework describing different categories of human needs, from basic survival needs to higher psychological needs.',
      points: [
        'Physiological needs: Food, water, sleep, and shelter.',
        'Safety needs: Security, protection, and stability.',
        'Love and belonging: Relationships, connection, and social support.',
        'Esteem needs: Confidence, achievement, and recognition.',
        'Self-actualisation: Personal growth and fulfilment.'
      ]
    },
    {
      title: 'Self-Determination Theory (SDT)',
      description:
        'Deci and Ryan’s theory explains how the quality of motivation is influenced by the satisfaction of three basic psychological needs.',
      points: [
        'Autonomy: Feeling that behaviour is personally chosen.',
        'Competence: Feeling capable of performing the behaviour.',
        'Relatedness: Feeling respected, understood, and connected to others.'
      ]
    },
    {
      title: 'Bandura’s Self-Efficacy Theory',
      description:
        'Self-efficacy refers to a person’s belief in their ability to perform a particular behaviour or achieve a specific outcome.',
      points: [
        'Mastery experiences: Learning through successful practice.',
        'Vicarious experiences: Observing others perform successfully.',
        'Verbal persuasion: Receiving credible encouragement and feedback.',
        'Physiological and emotional states: Interpreting bodily sensations and emotional responses.'
      ]
    },
    {
      title: 'Protection Motivation Theory (PMT)',
      description:
        'Explains how people evaluate health threats and their ability to cope with them.',
      points: [
        'Threat appraisal: Perceived severity and vulnerability.',
        'Coping appraisal: Response efficacy, self-efficacy, and response costs.',
        'Adaptive response: Taking protective action.',
        'Maladaptive response: Avoidance, denial, or other responses that fail to address the threat.'
      ]
    },
    {
      title: 'Health Action Process Approach (HAPA)',
      description:
        'Ralph Schwarzer’s framework explains the transition from motivation to actual health behaviour.',
      points: [
        'Motivational phase: Developing an intention to change.',
        'Volitional phase: Translating intention into action.',
        'Action planning: Deciding when, where, and how to act.',
        'Coping planning: Preparing for obstacles.',
        'Action control and maintenance: Monitoring behaviour and managing setbacks.'
      ]
    },
    {
      title: 'Implementation Intentions',
      description:
        'Peter Gollwitzer’s if–then planning strategy links a specific situational cue to a planned behaviour.',
      points: [
        'Identify a relevant cue.',
        'Specify the desired behaviour.',
        'Create an if–then statement.',
        'Practise the behaviour when the cue occurs.'
      ]
    }
  ],

  sections: [
    {
      id: 'introduction',
      heading: '1. Introduction: Why Knowing Is Not Enough',
      content: `
People often know which behaviours are beneficial for their health but still struggle to practise them consistently.

Examples include:

- Knowing that regular exercise improves health but remaining physically inactive.
- Understanding the importance of a balanced diet but frequently choosing unhealthy food.
- Knowing that prescribed medication is necessary but missing doses.
- Understanding the importance of screening but postponing appointments.

This difference between health knowledge and actual behaviour is an important subject in healthcare psychology.

Health behaviour is influenced by several interacting factors:

- Personal motivation.
- Beliefs and expectations.
- Confidence and perceived ability.
- Emotional responses.
- Social and environmental circumstances.
- Availability of resources.
- Habits and daily routines.

**Central concept:** Knowing what is healthy does not automatically mean that an individual has the motivation, confidence, opportunity, or practical plan to perform that behaviour.
      `
    },
    {
      id: 'maslow',
      heading: '2. Maslow’s Hierarchy of Needs: Foundations of Health Motivation',
      content: `
Abraham Maslow proposed the hierarchy of needs in the 1940s as a framework for understanding human motivation.

The framework describes five broad categories of human needs.

**1. Physiological Needs**

These are fundamental biological requirements.

Examples:
- Food.
- Water.
- Sleep.
- Breathing.
- Basic physical requirements.

**2. Safety Needs**

These involve protection, security, and stability.

Examples:
- Safe housing.
- Financial security.
- Physical safety.
- Access to healthcare.

**3. Love and Belonging Needs**

These involve social relationships and emotional connection.

Examples:
- Family relationships.
- Friendship.
- Social support.
- A sense of belonging.

**4. Esteem Needs**

These involve self-respect, confidence, achievement, and recognition.

Examples:
- Personal confidence.
- Independence.
- Achievement.
- Respect from others.

**5. Self-Actualisation**

This represents personal growth and the pursuit of individual potential.

Examples:
- Achieving meaningful goals.
- Developing abilities.
- Personal fulfilment.
- Pursuing long-term aspirations.

**Clinical application: Social Determinants of Health**

Maslow's framework helps illustrate why basic living conditions may influence health-related motivation.

Consider a patient with diabetes who has difficulty maintaining a healthy diet.

The difficulty may not be due to a lack of knowledge. The patient may experience:

- Food insecurity.
- Financial difficulties.
- Unstable housing.
- Limited access to healthy food.
- Inadequate social support.

In such circumstances, simply advising the patient to follow a strict dietary plan may be insufficient.

Healthcare professionals should consider the individual's living conditions and practical barriers.

**Important limitation:**

Maslow's hierarchy is a theoretical framework, not a universally established sequence through which every person must satisfy needs. People may pursue several categories of needs simultaneously, and cultural and social circumstances influence priorities.
      `
    },
    {
      id: 'self-determination',
      heading: '3. Self-Determination Theory: Finding Your Inner Drive',
      content: `
Self-Determination Theory (SDT) was developed by Edward Deci and Richard Ryan.

It explains how different types of motivation influence human behaviour and why some forms of motivation may be more sustainable than others.

**A. Extrinsic Motivation**

Extrinsic motivation involves performing an activity because of an external outcome or consequence.

Examples:
- Taking medication because a doctor insists.
- Exercising to receive a reward.
- Following a diet to avoid criticism.
- Attending appointments because of external pressure.

Extrinsic motivation is not necessarily ineffective. It can be useful, particularly when starting a new behaviour.

However, behaviour driven entirely by external pressure may be difficult to sustain when that pressure disappears.

**B. Intrinsic Motivation**

Intrinsic motivation involves performing an activity because the activity itself is interesting, enjoyable, or satisfying.

Examples:
- Walking because a person enjoys being outdoors.
- Exercising because physical activity feels enjoyable.
- Learning about nutrition out of personal interest.

**Important distinction:**

Not every health behaviour needs to become intrinsically enjoyable to be maintained.

For example, a patient may not enjoy taking medication but may personally value the health benefits and willingly incorporate treatment into daily life.

This is an example of internalised or autonomous extrinsic motivation.

**Three Basic Psychological Needs in SDT**

1. **Autonomy**

The feeling that one's behaviour is personally chosen rather than controlled by external pressure.

Clinical example: A healthcare professional discusses different suitable exercise options and allows the patient to participate in choosing a realistic plan.

2. **Competence**

The feeling that one has the ability and skills required to perform a behaviour.

Clinical example: A nurse demonstrates inhaler technique and allows the patient to practise until confident.

3. **Relatedness**

The feeling of being respected, supported, and connected to others.

Clinical example: A healthcare professional listens carefully, communicates empathetically, and develops a supportive relationship with the patient.

**Clinical importance:**

Healthcare professionals can support more autonomous motivation by:

- Providing meaningful choices.
- Explaining the reasons behind treatment.
- Encouraging realistic goals.
- Developing patient skills.
- Listening to concerns.
- Showing empathy and respect.

**Goal:** Move beyond simply telling patients what they must do and help them understand and personally value their health behaviours.
      `
    },
    {
      id: 'self-efficacy',
      heading: '4. Bandura’s Social Cognitive Theory and Self-Efficacy',
      content: `
Albert Bandura introduced the concept of self-efficacy as an important component of Social Cognitive Theory.

**Self-efficacy** refers to an individual's belief in their ability to organise and perform the actions required to manage a particular situation.

It is task-specific. A person may have high confidence in managing their diet but low confidence in performing regular physical exercise.

Self-efficacy can influence:

- Whether a person starts a behaviour.
- How much effort they invest.
- How long they continue when difficulties arise.
- How they respond to setbacks.
- Whether they attempt the behaviour again.

**Clinical example:**

A patient with asthma understands the importance of inhaled medication.

However, the patient may lack confidence in using the inhaler correctly.

Even when motivation is high, uncertainty about the technique can interfere with correct medication use.

Healthcare professionals can improve confidence through demonstration, supervised practice, and constructive feedback.

**Bandura's Four Sources of Self-Efficacy**

**1. Mastery Experiences**

Successful performance of a task is an important source of self-efficacy.

Example: A patient successfully demonstrates the correct inhaler technique after practising with a healthcare professional.

**2. Vicarious Experiences**

Observing another person successfully perform a task can increase confidence.

Example: A newly diagnosed patient watches another patient demonstrate how to use an insulin pen.

**3. Verbal Persuasion**

Credible encouragement and constructive feedback can support confidence.

Example: A healthcare professional tells a patient, "You performed the technique correctly today. Continue practising this way."

**4. Physiological and Emotional States**

People interpret bodily sensations and emotional responses when judging their ability to perform a task.

Example: A person may interpret mild nervousness during exercise as evidence of inability.

A healthcare professional can explain that mild nervousness or increased heart rate may occur during physical activity, while also teaching the patient to recognise symptoms that require medical assessment.

**Clinical applications:**

- Diabetes self-management.
- Medication administration.
- Inhaler technique.
- Smoking cessation.
- Physical activity.
- Dietary modification.
- Rehabilitation.

**Important:** Self-efficacy is an important predictor of health behaviour, but it is not the only determinant. Motivation, access, financial resources, illness severity, social support, and environmental barriers also matter.
      `
    },
    {
      id: 'protection-motivation',
      heading: '5. Protection Motivation Theory: The Role of Fear',
      content: `
Protection Motivation Theory (PMT), associated with Ronald Rogers, explains how people respond to information about health threats.

It examines how threat-related beliefs and coping-related beliefs influence protective behaviour.

The theory describes two major appraisal processes.

**A. Threat Appraisal**

Threat appraisal involves evaluating the danger associated with a health problem.

It includes:

1. **Perceived Severity**

How serious does the individual believe the health problem is?

Example: A person understands that uncontrolled hypertension may lead to serious cardiovascular complications.

2. **Perceived Vulnerability**

How likely does the individual believe they are to experience the health problem?

Example: A person with several risk factors believes they may be at increased risk of cardiovascular disease.

**B. Coping Appraisal**

Coping appraisal involves evaluating whether the recommended protective response is effective and whether the individual can perform it.

It includes:

1. **Response Efficacy**

Does the individual believe the recommended action will reduce the threat?

Example: A person believes that smoking cessation can reduce future health risks.

2. **Self-Efficacy**

Does the individual believe they can successfully perform the recommended action?

Example: A smoker believes they can follow a structured smoking cessation plan.

3. **Response Costs**

What difficulties, expenses, inconvenience, or disadvantages are associated with performing the protective behaviour?

Example: A patient may worry about medication costs or difficulty attending regular appointments.

**Fear Appeals in Healthcare**

Health campaigns sometimes use fear-inducing messages to communicate serious health risks.

Examples:
- Tobacco-related health warnings.
- Information about complications of uncontrolled diabetes.
- Messages about the consequences of untreated hypertension.

However, fear alone does not guarantee behaviour change.

If a person perceives a serious threat but believes they cannot do anything about it, they may experience distress and respond through avoidance or denial.

**Example:**

A patient is told about the serious complications of diabetes but receives no practical guidance about diet, medication, monitoring, or follow-up.

The information may increase anxiety without providing a clear pathway to action.

A more constructive approach combines:

- Accurate information about the threat.
- Clear recommendations.
- Practical instructions.
- Support to build confidence.
- Accessible treatment and follow-up.

**Clinical takeaway:** Health communication should explain the risk while also helping patients understand what they can realistically do about it.
      `
    },
    {
      id: 'intention-behavior-gap',
      heading: '6. The Intention–Behaviour Gap',
      content: `
The intention–behaviour gap refers to the difference between intending to perform a behaviour and actually performing it.

Examples:

- Intending to exercise but repeatedly postponing it.
- Planning to take medication regularly but forgetting doses.
- Deciding to stop smoking but continuing the habit.
- Planning to attend a health screening appointment but not booking it.

An intention is important, but it is not always sufficient to produce action.

People may encounter practical barriers, competing priorities, emotional difficulties, and environmental distractions.

The Health Action Process Approach (HAPA), developed by Ralph Schwarzer, explains how people can move from motivation towards sustained health behaviour.

HAPA describes two broad phases.

**A. Motivational Phase**

In this phase, an individual develops the intention to change.

Important influences include:

- Risk perception.
- Expected outcomes.
- Action self-efficacy.

Example:

A patient understands the health risks associated with physical inactivity and decides to start exercising.

**B. Volitional Phase**

In this phase, the individual translates intention into actual behaviour.

Important processes include:

- Action planning.
- Coping planning.
- Action control.
- Maintenance self-efficacy.
- Recovery self-efficacy.

Example:

The patient decides to walk for 20 minutes after breakfast on weekdays and develops a backup plan for rainy days.

**1. Action Planning**

Action planning specifies the practical details of a behaviour.

It answers:

- What will I do?
- When will I do it?
- Where will I do it?
- How will I do it?

Example:

"I will walk for 20 minutes at 7:00 AM in the nearby park on Monday, Wednesday, and Friday."

**2. Coping Planning**

Coping planning involves anticipating possible barriers and deciding how to respond.

Example:

"If it rains in the morning, I will walk indoors for 20 minutes instead."

**3. Action Control**

Action control involves monitoring behaviour and regulating actions to remain on track.

Example:

A patient records completed exercise sessions in a weekly activity tracker.

**4. Maintenance and Recovery Self-Efficacy**

Maintenance self-efficacy is confidence in continuing a behaviour despite difficulties.

Recovery self-efficacy is confidence in restarting a behaviour after a setback.

Example:

A patient misses exercise sessions during a busy week but believes they can restart their routine the following week.

**Clinical importance:**

HAPA highlights that successful behaviour change involves more than deciding to change. Practical planning, monitoring, and managing obstacles are also important.
      `
    },
    {
      id: 'implementation-intentions',
      heading: '7. Implementation Intentions: The Power of If–Then Planning',
      content: `
Implementation intentions are specific plans that link a situation or cue with a planned action.

Psychologist Peter Gollwitzer developed this approach to help people translate their goals into action.

The basic structure is:

**IF a specific situation occurs, THEN I will perform a particular behaviour.**

This creates a clear connection between an environmental cue and the desired action.

**Examples of Health-Related If–Then Plans**

**Example 1: Medication Adherence**

"If I finish brushing my teeth in the morning, then I will take my prescribed morning medication."

**Example 2: Physical Activity**

"If it is 7:00 AM on Monday, Wednesday, or Friday, then I will put on my walking shoes and begin my planned walk."

**Example 3: Healthy Eating**

"If I prepare my lunch for work, then I will include the vegetables planned in my dietary routine."

**Example 4: Medical Appointment**

"If I receive a reminder for my follow-up appointment, then I will confirm the appointment or contact the clinic."

**Why can implementation intentions help?**

They can:

- Reduce repeated decision-making.
- Connect behaviour with familiar cues.
- Make the desired action more specific.
- Help individuals respond to predictable situations.
- Support consistency.

**Habit Stacking**

Habit stacking is a practical approach in which a new behaviour is linked to an existing routine.

Example:

Existing habit: Brushing teeth.

New behaviour: Taking prescribed medication.

Plan: "After brushing my teeth in the morning, I will take my prescribed medication."

**Important medication safety note:**

Medication routines must follow the prescribed dose and timing. Linking a medicine to an existing habit is a reminder strategy, not permission to change the prescribed schedule.

**Clinical takeaway:** A specific action plan is generally more useful than a vague statement such as "I will become healthier."
      `
    },
    {
      id: 'integrated-clinical-application',
      heading: '8. Clinical Application: Combining the Five Theories',
      content: `
Consider a patient with type 2 diabetes who understands the importance of regular medication, physical activity, and dietary modification but struggles to follow the treatment plan.

Different psychological theories help identify different barriers.

**Step 1: Assess Basic Needs — Maslow**

The healthcare professional explores whether the patient has access to food, stable housing, financial resources, and healthcare services.

**Step 2: Support Autonomous Motivation — SDT**

The patient participates in choosing realistic dietary and physical activity goals.

The healthcare professional supports autonomy, competence, and relatedness.

**Step 3: Build Confidence — Self-Efficacy Theory**

The patient receives practical demonstrations and supervised practice in glucose monitoring and medication-related tasks.

Successful practice helps develop confidence.

**Step 4: Communicate Risk and Solutions — PMT**

The healthcare professional explains potential complications of uncontrolled diabetes while providing clear, achievable steps to reduce risk.

**Step 5: Develop Action Plans — HAPA**

The patient develops specific plans for medication, meals, physical activity, and glucose monitoring.

**Step 6: Link Actions to Cues — Implementation Intentions**

The patient uses suitable daily routines and reminders to support the prescribed treatment plan.

**Example action plan:**

"If I finish breakfast at 8:00 AM, then I will follow my prescribed morning medication schedule."

"If heavy rain prevents my usual walk, then I will use the indoor activity option approved for my circumstances."

**Important:** Individualised care is essential. Medication schedules, exercise recommendations, and dietary plans must be appropriate to the patient's medical condition and professional advice.
      `
    },
    {
      id: 'comparison',
      heading: '9. Comparison of the Five Major Theories',
      content: `
Each theory explains a different part of health motivation and behaviour change.

| Theory | Main focus | Key concept |
|---|---|---|
| Maslow's Hierarchy | Human needs | Five levels of needs |
| Self-Determination Theory | Quality of motivation | Autonomy, competence, relatedness |
| Social Cognitive Theory | Belief in personal ability | Self-efficacy |
| Protection Motivation Theory | Response to health threats | Threat and coping appraisal |
| HAPA | Converting intention into action | Motivational and volitional phases |

**How they work together:**

- Maslow helps us consider the individual's basic and social needs.
- SDT explains how to support meaningful and autonomous motivation.
- Self-efficacy explains confidence in performing a behaviour.
- PMT explains how people evaluate health threats and protective responses.
- HAPA explains how intention can be converted into action through planning.

Implementation intentions provide a practical method of connecting a planned action to a specific cue.

Together, these frameworks provide a broader understanding of health behaviour change.
      `
    },
    {
      id: 'summary',
      heading: '10. Summary and Key Takeaways',
      content: `
Health behaviour is influenced by more than knowledge.

Five major theoretical approaches help explain why individuals adopt or avoid healthy behaviours.

**Maslow's Hierarchy of Needs**

Human motivation is influenced by physiological, safety, belonging, esteem, and self-actualisation needs.

**Self-Determination Theory**

Autonomy, competence, and relatedness support more autonomous forms of motivation.

**Bandura's Self-Efficacy**

Confidence in the ability to perform a behaviour influences initiation, persistence, and recovery after setbacks.

**Protection Motivation Theory**

Health decisions are influenced by perceived threat and perceived ability to cope with that threat.

**Health Action Process Approach**

Behaviour change involves both developing an intention and translating that intention into action.

**Implementation Intentions**

If–then plans connect specific situations with planned behaviours.

**Final concept:**

Knowing is not the same as doing.

Sustainable health behaviour requires motivation, confidence, opportunity, practical planning, and continued support.
      `
    }
  ],

  keyPoints: [
    'Health behaviour is influenced by psychological, social, environmental, and practical factors.',
    'Maslow proposed five broad categories of human needs.',
    'Basic needs and social determinants of health may influence the ability to prioritise healthcare.',
    'Self-Determination Theory was developed by Edward Deci and Richard Ryan.',
    'The three basic psychological needs in SDT are autonomy, competence, and relatedness.',
    'Intrinsic motivation involves performing an activity because it is inherently interesting or satisfying.',
    'Autonomous extrinsic motivation can also support sustained health behaviour.',
    'Bandura described self-efficacy as belief in one’s ability to perform a specific behaviour.',
    'The four sources of self-efficacy are mastery experiences, vicarious experiences, verbal persuasion, and physiological and emotional states.',
    'Protection Motivation Theory involves threat appraisal and coping appraisal.',
    'Threat appraisal includes perceived severity and perceived vulnerability.',
    'Coping appraisal includes response efficacy, self-efficacy, and response costs.',
    'Fear-based communication should be accompanied by realistic and achievable protective actions.',
    'HAPA was developed by Ralph Schwarzer.',
    'HAPA distinguishes the motivational phase from the volitional phase.',
    'Action planning specifies what, when, where, and how.',
    'Coping planning anticipates obstacles and prepares responses.',
    'Implementation intentions use an if–then structure.',
    'Peter Gollwitzer is associated with implementation intentions.',
    'A specific action plan can help bridge the intention–behaviour gap.'
  ],

  rapid: [
    {
      term: 'Health Motivation',
      definition: 'Psychological processes that influence the adoption and maintenance of health-related behaviours.'
    },
    {
      term: 'Maslow’s Hierarchy',
      definition: 'A framework describing five broad categories of human needs.'
    },
    {
      term: 'Physiological Needs',
      definition: 'Basic biological requirements such as food, water, and sleep.'
    },
    {
      term: 'Self-Determination Theory',
      definition: 'A theory explaining motivation through autonomy, competence, and relatedness.'
    },
    {
      term: 'Intrinsic Motivation',
      definition: 'Performing an activity because it is inherently interesting or satisfying.'
    },
    {
      term: 'Extrinsic Motivation',
      definition: 'Performing an activity to achieve an external outcome or consequence.'
    },
    {
      term: 'Autonomy',
      definition: 'Feeling that behaviour is personally chosen and self-directed.'
    },
    {
      term: 'Competence',
      definition: 'Feeling capable of performing a particular activity.'
    },
    {
      term: 'Relatedness',
      definition: 'Feeling respected, supported, and connected to others.'
    },
    {
      term: 'Self-Efficacy',
      definition: 'Belief in one’s ability to perform a specific behaviour.'
    },
    {
      term: 'Mastery Experience',
      definition: 'Building confidence through successful performance.'
    },
    {
      term: 'Vicarious Experience',
      definition: 'Learning confidence by observing another person succeed.'
    },
    {
      term: 'Verbal Persuasion',
      definition: 'Credible encouragement and feedback that support confidence.'
    },
    {
      term: 'Protection Motivation Theory',
      definition: 'A theory explaining protective health behaviour through threat and coping appraisal.'
    },
    {
      term: 'Threat Appraisal',
      definition: 'Evaluation of perceived severity and vulnerability.'
    },
    {
      term: 'Coping Appraisal',
      definition: 'Evaluation of response efficacy, self-efficacy, and response costs.'
    },
    {
      term: 'HAPA',
      definition: 'Health Action Process Approach, developed by Ralph Schwarzer.'
    },
    {
      term: 'Motivational Phase',
      definition: 'The phase in which an individual develops an intention to change.'
    },
    {
      term: 'Volitional Phase',
      definition: 'The phase involving planning, action, and maintenance.'
    },
    {
      term: 'Action Planning',
      definition: 'Specifying what, when, where, and how a behaviour will be performed.'
    },
    {
      term: 'Coping Planning',
      definition: 'Anticipating obstacles and deciding how to respond.'
    },
    {
      term: 'Implementation Intention',
      definition: 'An if–then plan connecting a specific cue with a planned behaviour.'
    },
    {
      term: 'Intention–Behaviour Gap',
      definition: 'The difference between intending to perform a behaviour and actually performing it.'
    },
    {
      term: 'Habit Stacking',
      definition: 'Linking a new behaviour to an existing routine or habit.'
    }
  ],

  animation: 'health-motivation-and-behavior-change',

  quiz: [
    {
      question: 'Who proposed the hierarchy of needs?',
      options: [
        'Albert Bandura',
        'Abraham Maslow',
        'Edward Deci',
        'Ralph Schwarzer'
      ],
      answer: 1,
      explanation: 'Abraham Maslow proposed the hierarchy of needs in the 1940s.'
    },
    {
      question: 'Which of the following represents a physiological need?',
      options: [
        'Recognition',
        'Self-esteem',
        'Food and water',
        'Social belonging'
      ],
      answer: 2,
      explanation: 'Food and water are fundamental physiological requirements.'
    },
    {
      question: 'Which statement about Maslow’s hierarchy is most accurate?',
      options: [
        'Every individual must satisfy each level completely before moving upward.',
        'It is a theoretical framework, and needs may overlap.',
        'It explains only biological motivation.',
        'It is a universally proven sequence of human behaviour.'
      ],
      answer: 1,
      explanation: 'The hierarchy is a theoretical framework, not a rigid sequence followed by every individual.'
    },
    {
      question: 'Self-Determination Theory was developed by:',
      options: [
        'Deci and Ryan',
        'Lazarus and Folkman',
        'Kobasa and Maddi',
        'Beck and Ellis'
      ],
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
      question: 'A patient exercises because they genuinely enjoy walking. This is an example of:',
      options: [
        'Intrinsic motivation',
        'External punishment',
        'Fear appraisal',
        'Response cost'
      ],
      answer: 0,
      explanation: 'Intrinsic motivation involves performing an activity because it is inherently enjoyable or satisfying.'
    },
    {
      question: 'What does autonomy mean in Self-Determination Theory?',
      options: [
        'Being forced to follow instructions',
        'Feeling that behaviour is personally chosen',
        'Receiving financial rewards',
        'Avoiding all social relationships'
      ],
      answer: 1,
      explanation: 'Autonomy involves experiencing personal choice and self-direction.'
    },
    {
      question: 'Self-efficacy is primarily associated with:',
      options: [
        'Abraham Maslow',
        'Albert Bandura',
        'Jon Kabat-Zinn',
        'Edmund Jacobson'
      ],
      answer: 1,
      explanation: 'Albert Bandura developed the influential concept of self-efficacy.'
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
      explanation: 'Self-efficacy is task-specific confidence in one’s ability to perform an action.'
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
      explanation: 'Mastery experiences build confidence through successful performance.'
    },
    {
      question: 'Observing another patient successfully use an insulin pen is an example of:',
      options: [
        'Vicarious experience',
        'Response cost',
        'Threat appraisal',
        'Action control'
      ],
      answer: 0,
      explanation: 'Vicarious experience involves learning by observing another person.'
    },
    {
      question: 'How many major sources of self-efficacy did Bandura describe?',
      options: [
        'Two',
        'Three',
        'Four',
        'Six'
      ],
      answer: 2,
      explanation: 'The four sources are mastery experiences, vicarious experiences, verbal persuasion, and physiological and emotional states.'
    },
    {
      question: 'Protection Motivation Theory is associated with:',
      options: [
        'Ronald Rogers',
        'Abraham Maslow',
        'Carl Rogers',
        'Edmund Jacobson'
      ],
      answer: 0,
      explanation: 'Ronald Rogers is associated with the development of Protection Motivation Theory.'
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
      explanation: 'PMT explains protective behaviour through threat appraisal and coping appraisal.'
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
      explanation: 'Perceived severity concerns the seriousness of a health threat.'
    },
    {
      question: 'Which of the following is part of coping appraisal in PMT?',
      options: [
        'Perceived severity',
        'Perceived vulnerability',
        'Response efficacy',
        'Social belonging'
      ],
      answer: 2,
      explanation: 'Coping appraisal includes response efficacy, self-efficacy, and response costs.'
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
      explanation: 'Threat information without realistic and achievable protective actions may lead to maladaptive responses.'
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
      options: [
        'Peter Gollwitzer',
        'Ralph Schwarzer',
        'Edward Deci',
        'Ronald Rogers'
      ],
      answer: 1,
      explanation: 'Ralph Schwarzer developed HAPA.'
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
      explanation: 'HAPA distinguishes the motivational phase from the volitional phase.'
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
      explanation: 'Action planning specifies the practical details of the intended behaviour.'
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
      explanation: 'Coping planning prepares the individual to deal with possible obstacles.'
    },
    {
      question: 'Implementation intentions are associated with:',
      options: [
        'Peter Gollwitzer',
        'Abraham Maslow',
        'Suzanne Kobasa',
        'Richard Lazarus'
      ],
      answer: 0,
      explanation: 'Peter Gollwitzer developed the influential concept of implementation intentions.'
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
      explanation: 'An implementation intention links a specific cue to a planned behaviour using an if–then structure.'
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
      explanation: 'The intention–behaviour gap describes why intentions do not always translate into actual behaviour.'
    }
  ]
};

export const lessons = [healthMotivationAndBehaviorChange];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default healthMotivationAndBehaviorChange;
