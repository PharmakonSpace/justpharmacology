// HealthBeliefModel.js

export const healthBeliefModelLesson = {
  id: 'health-belief-model',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-28',
  addedOrder: 15,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'Understanding the Health Belief Model: Six Drivers of Health Behavior',
  subtitle: 'Exploring the six psychological constructs that influence health decisions',
  level: 'Beginner',
  time: '18–22 min',
  description:
    'Learn how perceived risk, expected benefits, barriers, cues to action, and self-efficacy shape health behavior. Explore the Health Belief Model, its limitations, and practical ways to help bridge the gap between health intentions and action.',
  video: {
    youtubeId: 'vHqFJ0ek_UQ',
    title: 'Health Belief Model: From Belief to Health Behavior'
  },

  healthBeliefSteps: [
    {
      title: 'Recognize the Health Behavior Gap',
      description:
        'Explore why knowing what is healthy does not always lead to doing it.'
    },
    {
      title: 'Understand the Health Belief Model',
      description:
        'Learn how the model explains health decisions through a person’s beliefs and perceptions.'
    },
    {
      title: 'Identify the Six Core Constructs',
      description:
        'Examine susceptibility, severity, benefits, barriers, cues to action, and self-efficacy.'
    },
    {
      title: 'Recognize Perceived Barriers',
      description:
        'Identify physical, financial, psychological, and logistical obstacles to health behavior.'
    },
    {
      title: 'Understand the Model’s Limitations',
      description:
        'Explore how social norms, culture, and emotional fear can influence decisions beyond individual beliefs.'
    },
    {
      title: 'Turn Beliefs Into Action',
      description:
        'Learn how personalized information, barrier reduction, reminders, and small steps can support behavior change.'
    },
    {
      title: 'Create an If–Then Plan',
      description:
        'Use implementation intentions to connect a specific cue with a planned action.'
    },
    {
      title: 'Build a Practical Behavior Plan',
      description:
        'Apply the model to a health habit and identify one manageable next step.'
    }
  ],

  frameworks: [
    {
      name: 'HEALTH-BELIEF-MODEL',
      items: [
        { init: 'S', label: 'Perceived susceptibility: How likely do I think this health problem is for me?' },
        { init: 'V', label: 'Perceived severity: How serious do I believe its consequences could be?' },
        { init: 'B', label: 'Perceived benefits: What do I expect to gain from the recommended action?' },
        { init: 'R', label: 'Perceived barriers: What costs or obstacles do I expect?' },
        { init: 'C', label: 'Cues to action: What prompt might help me begin?' },
        { init: 'E', label: 'Self-efficacy: How confident am I that I can carry out the action?' }
      ]
    },
    {
      name: 'HEALTH-DECISION-CHECK',
      items: [
        { init: 'T', label: 'Threat: How vulnerable do I feel, and how serious does the outcome seem?' },
        { init: 'G', label: 'Gain: What benefit do I expect from taking action?' },
        { init: 'B', label: 'Barrier: What makes the action difficult or costly?' },
        { init: 'P', label: 'Prompt and confidence: What cue will help, and do I feel able to act?' }
      ]
    },
    {
      name: 'BARRIER-CHECK',
      items: [
        { init: 'P', label: 'Physical: pain, discomfort, or side effects' },
        { init: 'F', label: 'Financial: medication, transport, or service costs' },
        { init: 'E', label: 'Emotional or social: anxiety, embarrassment, or stigma' },
        { init: 'L', label: 'Logistical: time, complexity, access, or competing responsibilities' }
      ]
    },
    {
      name: 'BELIEF-TO-ACTION',
      items: [
        { init: 'R', label: 'Explain risk and expected benefit clearly and personally' },
        { init: 'L', label: 'Lower practical and perceived barriers' },
        { init: 'C', label: 'Add a cue that prompts the behavior' },
        { init: 'S', label: 'Build confidence through manageable steps and support' },
        { init: 'I', label: 'Use an if–then implementation intention' }
      ]
    },
    {
      name: 'IMPLEMENTATION-INTENTION',
      items: [
        { init: 'I', label: 'If a specific situation or cue occurs...' },
        { init: 'T', label: '...then I will perform a clearly defined action.' }
      ]
    }
  ],

  sections: [
    {
      id: 'health-behavior-gap',
      heading: '1. The Health Behavior Gap',
      content: `
People often know what supports health—eating well, getting enough sleep, taking prescribed medication, or being physically active—yet still find it difficult to follow through.

Health decisions are not made by perfectly rational calculators. A person responds to their own understanding of risk, their expectations, feelings, circumstances, and available options.

For example, hearing that a health condition increases the risk of a serious outcome does not automatically lead someone to change their behavior. The person’s perception of that risk can influence whether the recommendation feels relevant or urgent.

This difference between intending to act and actually acting is often called the intention–behavior gap.
`
    },
    {
      id: 'health-belief-model-origins',
      heading: '2. The Health Belief Model',
      content: `
The Health Belief Model (HBM) was developed in the 1950s by public health researchers, including Godfrey Hochbaum, Irwin Rosenstock, and Stephen Kegels, to help understand why people did or did not participate in preventive health programs.

One important context was the limited uptake of tuberculosis screening, including chest X-ray programs that were offered to the public. The model was developed to explain why access to a health service alone may not be enough to motivate people to use it.

The HBM proposes that health behavior is influenced by a person’s beliefs about the health threat, the value of taking action, the obstacles they expect, and the prompts and confidence that help them act.

The model is a framework for understanding behavior—not a guarantee that people will make decisions through a fully rational calculation.
`
    },
    {
      id: 'six-core-constructs',
      heading: '3. The Six Core Constructs',
      content: `
The HBM is commonly described through six core constructs:

1. Perceived susceptibility: How likely does the person believe they are to experience the health problem?
2. Perceived severity: How serious does the person believe the health problem and its consequences could be?
3. Perceived benefits: How effective or worthwhile does the person believe the recommended action will be?
4. Perceived barriers: What costs, difficulties, or disadvantages does the person expect?
5. Cues to action: What reminder, event, or prompt might trigger the behavior?
6. Self-efficacy: How confident is the person that they can carry out the action?

The first two constructs relate to perceived threat. Benefits and barriers shape how the action is evaluated. Cues to action and self-efficacy can help move a person from considering a behavior to attempting it.
`
    },
    {
      id: 'susceptibility-and-severity',
      heading: '4. Perceived Susceptibility and Severity',
      content: `
Perceived susceptibility concerns whether a person believes a health problem could affect them. Perceived severity concerns how serious they believe its consequences might be.

A person with high blood pressure may feel well and therefore believe they are not vulnerable to harm. Because high blood pressure can have no obvious symptoms, feeling fine does not necessarily mean the condition is harmless or that prescribed treatment is unnecessary.

Clinicians can support informed decisions by explaining the person’s individual risk and the possible consequences in clear, understandable language. Risk communication should be accurate and personalized, without exaggerating danger or creating unnecessary fear.
`
    },
    {
      id: 'benefits-and-barriers',
      heading: '5. Perceived Benefits and Barriers',
      content: `
Perceived benefits are the outcomes a person expects from taking action. A patient may be more willing to follow a treatment plan when they understand what it is intended to do and how it may help.

Perceived barriers are the expected costs or obstacles. These may include:
- Physical barriers, such as discomfort or medication side effects.
- Financial barriers, such as prescription costs or transport expenses.
- Psychological or social barriers, such as anxiety, embarrassment, or stigma.
- Logistical barriers, such as a complicated schedule, limited access, or competing responsibilities.

For example, a patient may struggle with an inhaler because they feel embarrassed using it in public. Another patient may find a multi-step daily treatment routine too difficult to fit into their schedule.

Barriers are not automatically evidence of laziness or weak willpower. They may reflect real constraints that need to be understood and addressed.
`
    },
    {
      id: 'cues-and-self-efficacy',
      heading: '6. Cues to Action and Self-Efficacy',
      content: `
A cue to action is a prompt that helps trigger a health behavior. Examples include a medication reminder, a visual organizer, a follow-up message, or a routine linked to an existing daily activity.

Self-efficacy is a person’s confidence in their ability to carry out the behavior. A person may believe a behavior is beneficial but still feel unsure about how to begin or whether they can maintain it.

Confidence can be supported through clear instructions, practice, encouragement, practical assistance, and manageable steps. A cue may help someone remember to act, while self-efficacy influences whether the action feels achievable.
`
    },
    {
      id: 'perceived-barriers',
      heading: '7. Perceived Barriers: A Major Obstacle to Change',
      content: `
Perceived barriers are an important influence on whether people begin or maintain health behaviors. When the expected costs or difficulties seem greater than the expected benefits, a person may delay, avoid, or stop the behavior.

The barriers can be practical and substantial: a medication may be expensive, cause unpleasant effects, require a difficult schedule, or be hard to obtain. Other barriers may involve fear, stigma, or uncertainty about what to do.

The HBM encourages clinicians to ask what makes the recommended behavior difficult rather than assuming that non-adherence is simply a character flaw.

The relative influence of each barrier varies by person and circumstance. A barrier that is minor for one person may be decisive for another.
`
    },
    {
      id: 'model-limitations',
      heading: '8. Where the Model Has Limitations',
      content: `
The HBM helps organize beliefs that may influence health behavior, but it does not explain every decision. People are also shaped by their social environment, cultural context, habits, emotions, resources, and access to care.

The Theory of Planned Behavior, associated with Icek Ajzen, includes subjective norms: a person’s perception of what important others expect or approve of. Family, community, and cultural views can influence whether someone accepts a treatment or follows a recommendation.

Protection Motivation Theory also considers fear and threat-related emotional responses alongside beliefs about coping and protective action.

These models highlight that health behavior is not only an individual cost–benefit calculation. Social expectations, emotion, and real-world circumstances also matter.
`
    },
    {
      id: 'from-belief-to-action',
      heading: '9. From Belief to Action',
      content: `
The HBM can help clinicians and individuals identify which beliefs or obstacles may need attention.

A practical approach is to:
- Explain susceptibility and severity using accurate, personalized information.
- Clarify the expected benefits of the recommended behavior.
- Ask about barriers and work to reduce them where possible.
- Add a cue to action, such as a reminder or organizer.
- Build self-efficacy with clear instructions, practice, and manageable steps.

For example, if cost is a barrier, discuss affordable options with the prescribing clinician or pharmacist. If the schedule is too complicated, ask the care team whether a simpler regimen is clinically appropriate. Do not change prescribed medication without consulting an appropriate health professional.
`
    },
    {
      id: 'implementation-intentions',
      heading: '10. Implementation Intentions: Make an If–Then Plan',
      content: `
Psychologist Peter Gollwitzer described implementation intentions as specific plans that connect a situation or cue with an intended action.

Instead of saying, “I want to exercise more,” a person can make the plan: “If it is 7:00 a.m. on Tuesday, then I will put on my sneakers and walk for 20 minutes.”

The plan identifies:
- The cue: when or where the action should begin.
- The action: a specific behavior that can be carried out.

An if–then plan can reduce the need to decide in the moment and make the intended behavior easier to remember. The action should be realistic and appropriate for the person’s health and circumstances.
`
    },
    {
      id: 'apply-the-model',
      heading: '11. Apply the HBM to a Health Habit',
      content: `
Choose a health behavior that has been difficult to start or maintain. Then ask:

1. Do I believe this health issue could affect me?
2. How serious do I believe the consequences could be?
3. What benefit do I expect from the recommended action?
4. What is the biggest barrier—physical, financial, emotional, social, or logistical?
5. What cue could remind me to act?
6. What would make me more confident that I can do it?

Use the answers to choose one practical change. This might mean asking a clinician a question, simplifying a routine with professional guidance, setting a reminder, or starting with a smaller achievable step.

The purpose is not to blame yourself for a difficult habit. It is to understand the obstacle and design a response that makes the healthy action more achievable.
`
    }
  ],

  keyPoints: [
    'Knowing what is healthy does not automatically lead to healthy behavior.',
    'The intention–behavior gap describes the difference between intending to act and actually acting.',
    'The Health Belief Model was developed to help explain participation in preventive health behavior.',
    'The HBM includes six core constructs: susceptibility, severity, benefits, barriers, cues to action, and self-efficacy.',
    'Perceived susceptibility concerns the person’s belief about their likelihood of experiencing a health problem.',
    'Perceived severity concerns the person’s belief about the seriousness of the problem and its consequences.',
    'Perceived benefits are the expected advantages of taking action.',
    'Perceived barriers include physical, financial, psychological, social, and logistical obstacles.',
    'Cues to action are prompts that may trigger a behavior.',
    'Self-efficacy is confidence in one’s ability to carry out the behavior.',
    'Perceived barriers can be important obstacles, but their influence varies by person and context.',
    'Non-adherence should not automatically be treated as laziness or weak willpower.',
    'The Theory of Planned Behavior adds subjective norms, including perceived social expectations.',
    'Protection Motivation Theory considers fear and threat-related motivation.',
    'Personalized risk communication should be accurate and should not exaggerate danger.',
    'Implementation intentions connect a specific cue with a clearly defined action using an if–then plan.',
    'Health behavior support should address both beliefs and real-world barriers.',
    'Changes to prescribed medication should be discussed with an appropriate health professional.'
  ],

  rapid: [
    { term: 'Health Belief Model (HBM)', definition: 'A framework for understanding how health beliefs may influence health behavior.' },
    { term: 'Intention–behavior gap', definition: 'The difference between intending to perform a behavior and actually doing it.' },
    { term: 'Perceived susceptibility', definition: 'A person’s belief about their likelihood of experiencing a health problem.' },
    { term: 'Perceived severity', definition: 'A person’s belief about how serious a health problem and its consequences could be.' },
    { term: 'Perceived benefits', definition: 'The expected advantages of taking a recommended health action.' },
    { term: 'Perceived barriers', definition: 'The expected costs, difficulties, or obstacles associated with an action.' },
    { term: 'Cue to action', definition: 'A prompt that may trigger a health behavior.' },
    { term: 'Self-efficacy', definition: 'Confidence in one’s ability to perform a behavior.' },
    { term: 'Subjective norms', definition: 'Perceived social expectations that may influence behavior.' },
    { term: 'Implementation intention', definition: 'A specific if–then plan linking a cue or situation to an action.' }
  ],

  animation: 'health-belief-model',

  quiz: [
    {
      question: 'What does the intention–behavior gap refer to?',
      options: [
        'The difference between a diagnosis and a laboratory result',
        'The difference between intending to act and actually acting',
        'The difference between two treatment options',
        'The time required for a medication to work'
      ],
      answer: 1,
      explanation: 'The intention–behavior gap describes why a person may intend to follow a health recommendation but not carry it out.'
    },
    {
      question: 'The Health Belief Model was developed in part to understand why people:',
      options: [
        'Always choose the most expensive treatment',
        'Avoid or do not participate in available preventive health programs',
        'Prefer exercise over medication',
        'Respond identically to the same health risk'
      ],
      answer: 1,
      explanation: 'The model was developed to help explain participation in preventive health programs, including tuberculosis screening.'
    },
    {
      question: 'Which is one of the six core HBM constructs?',
      options: [
        'Perceived susceptibility',
        'Medication half-life',
        'Social learning score',
        'Disease incidence'
      ],
      answer: 0,
      explanation: 'The six constructs are susceptibility, severity, benefits, barriers, cues to action, and self-efficacy.'
    },
    {
      question: 'Perceived susceptibility refers to:',
      options: [
        'How serious a person believes a condition could be',
        'How likely a person believes they are to experience a condition',
        'How much a treatment costs',
        'How confident a person is in using a reminder'
      ],
      answer: 1,
      explanation: 'Susceptibility is the person’s perceived likelihood of experiencing the health problem.'
    },
    {
      question: 'Perceived severity concerns:',
      options: [
        'The seriousness of the health problem and its possible consequences',
        'The person’s confidence in performing a behavior',
        'The number of reminders in a treatment plan',
        'The availability of a pharmacy'
      ],
      answer: 0,
      explanation: 'Severity is the person’s belief about how serious the health problem and its consequences may be.'
    },
    {
      question: 'Which example best represents a perceived benefit?',
      options: [
        'A patient expects a treatment to reduce a health risk',
        'A patient cannot afford a prescription',
        'A patient feels embarrassed using an inhaler',
        'A patient forgets an appointment'
      ],
      answer: 0,
      explanation: 'A perceived benefit is an expected advantage of taking the recommended action.'
    },
    {
      question: 'A complicated daily treatment schedule is best classified as a:',
      options: [
        'Cue to action',
        'Perceived barrier',
        'Perceived severity',
        'Subjective norm'
      ],
      answer: 1,
      explanation: 'A complicated schedule is a logistical barrier that can make a behavior difficult to maintain.'
    },
    {
      question: 'Which is an example of a cue to action?',
      options: [
        'A reminder alarm for a scheduled behavior',
        'A belief that a disease is severe',
        'A medication’s mechanism of action',
        'A person’s family history'
      ],
      answer: 0,
      explanation: 'A reminder can act as a prompt that helps trigger the intended behavior.'
    },
    {
      question: 'Self-efficacy means:',
      options: [
        'Belief that a health condition is severe',
        'Confidence in one’s ability to perform a behavior',
        'The cost of a treatment',
        'The influence of family expectations'
      ],
      answer: 1,
      explanation: 'Self-efficacy concerns confidence in one’s ability to carry out the action.'
    },
    {
      question: 'A patient skips prescribed medication because it is too expensive. This most directly illustrates:',
      options: [
        'A financial barrier',
        'A cue to action',
        'Perceived severity',
        'Self-efficacy'
      ],
      answer: 0,
      explanation: 'Medication cost is a financial barrier. The appropriate response is to discuss feasible options with the care team.'
    },
    {
      question: 'Why should clinicians ask about barriers rather than assume a patient is lazy?',
      options: [
        'Because barriers are always imaginary',
        'Because non-adherence may reflect practical or perceived obstacles',
        'Because beliefs never influence behavior',
        'Because reminders solve every problem'
      ],
      answer: 1,
      explanation: 'Behavior may be affected by real constraints such as cost, side effects, stigma, access, or regimen complexity.'
    },
    {
      question: 'What does the Theory of Planned Behavior add to the discussion?',
      options: [
        'Subjective norms and perceived social expectations',
        'Only physiological measurements',
        'A list of medication side effects',
        'A replacement for all health behavior models'
      ],
      answer: 0,
      explanation: 'The Theory of Planned Behavior includes subjective norms, which reflect perceived social expectations.'
    },
    {
      question: 'Protection Motivation Theory is noted in the lesson for emphasizing:',
      options: [
        'Fear and threat-related motivation',
        'Only financial costs',
        'The anatomy of the respiratory system',
        'The effect of reminders on memory alone'
      ],
      answer: 0,
      explanation: 'Protection Motivation Theory considers fear and threat-related responses alongside beliefs about protective action.'
    },
    {
      question: 'Which is the best example of an implementation intention?',
      options: [
        '“I should exercise more someday.”',
        '“Exercise is good for my health.”',
        '“If it is 7:00 a.m. on Tuesday, then I will walk for 20 minutes.”',
        '“I will wait until I feel motivated.”'
      ],
      answer: 2,
      explanation: 'An implementation intention links a specific cue or situation with a defined action.'
    },
    {
      question: 'What is a key purpose of an if–then plan?',
      options: [
        'To guarantee that a behavior will never be missed',
        'To connect a cue with an action and reduce in-the-moment decision-making',
        'To eliminate every barrier permanently',
        'To replace medical advice'
      ],
      answer: 1,
      explanation: 'A specific cue-action plan can make the intended behavior easier to remember and initiate, though it cannot guarantee success.'
    },
    {
      question: 'Which approach is most consistent with applying the HBM in clinical care?',
      options: [
        'Give the same risk message to every patient and avoid discussing barriers',
        'Focus only on increasing fear',
        'Understand the patient’s beliefs, explain benefits clearly, and address barriers',
        'Assume that access alone guarantees adherence'
      ],
      answer: 2,
      explanation: 'The HBM can guide individualized communication and practical support by identifying beliefs and barriers relevant to the person.'
    }
  ]
};

export const lessons = [healthBeliefModelLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default healthBeliefModelLesson;
