// StressAppraisalCoping.js

export const stressAppraisalCopingLesson = {
  id: 'stress-appraisal-coping',
  isNew: true,
  isLatest: false,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-28',
  addedOrder: 14,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'Stress: Appraisal, Coping & Clinical Interventions',
  subtitle: 'Understanding the Stress Response and Choosing Evidence-Based Ways to Cope',
  level: 'Beginner',
  time: '18–22 min',
  description:
    'Explore stress as an interaction between environmental demands and perceived coping resources. Learn how cognitive appraisal shapes stress, when to use problem-focused or emotion-focused coping, and how resilience and clinical interventions can support stress regulation.',
  video: {
    youtubeId: 'u5N27-svzGQ',
    title: 'Stress: Appraisal, Coping & Clinical Interventions'
  },

  stressSteps: [
    {
      title: 'Reframe the Stress Response',
      description:
        'Understand stress as a dynamic interaction between a person and their environment, rather than only as an external event.'
    },
    {
      title: 'Understand Cognitive Appraisal',
      description:
        'Explore how primary and secondary appraisal influence whether a situation is experienced as stressful.'
    },
    {
      title: 'Choose a Coping Strategy',
      description:
        'Distinguish problem-focused coping from emotion-focused coping and match the approach to the situation.'
    },
    {
      title: 'Build Psychological Hardiness',
      description:
        'Learn the three Cs of hardiness and understand resilience as a capacity that can change over time.'
    },
    {
      title: 'Recognize the Stress Response',
      description:
        'Review the sympathetic fight-or-flight response and its physical effects.'
    },
    {
      title: 'Use Progressive Muscle Relaxation',
      description:
        'Understand how deliberately tensing and releasing muscle groups can support physical relaxation.'
    },
    {
      title: 'Apply Cognitive and Mindfulness-Based Tools',
      description:
        'Explore cognitive restructuring, mindfulness-based stress reduction, and biofeedback.'
    },
    {
      title: 'Match Tools to the Person and Context',
      description:
        'Bring appraisal, coping, resilience, and clinical interventions together in a practical stress-management approach.'
    }
  ],

  frameworks: [
    {
      name: 'TRANSACTIONAL-STRESS-MODEL',
      items: [
        { init: 'D', label: 'Environmental demands' },
        { init: 'R', label: 'Perceived coping resources' },
        { init: 'A', label: 'Appraisal of the relationship between demands and resources' },
        { init: 'S', label: 'Stress response and coping' },
        { init: 'F', label: 'Feedback and reappraisal as the situation changes' }
      ]
    },
    {
      name: 'COGNITIVE-APPRAISAL',
      items: [
        { init: 'P', label: 'Primary appraisal: What does this situation mean to me?' },
        { init: 'S', label: 'Secondary appraisal: What resources and options do I have?' },
        { init: 'R', label: 'Reappraisal: Has the situation or my understanding changed?' }
      ]
    },
    {
      name: 'COPING-CHOICE',
      items: [
        { init: 'P', label: 'Problem-focused: change or manage the stressor when possible' },
        { init: 'E', label: 'Emotion-focused: regulate the emotional response when needed' },
        { init: 'M', label: 'Match the strategy to controllability, context, and the person' }
      ]
    },
    {
      name: 'HARDINESS-3CS',
      items: [
        { init: 'C', label: 'Control: recognize areas where actions can make a difference' },
        { init: 'C', label: 'Commitment: stay meaningfully engaged with life and responsibilities' },
        { init: 'C', label: 'Challenge: approach change as an opportunity to learn when appropriate' }
      ]
    },
    {
      name: 'STRESS-INTERVENTION-TOOLKIT',
      items: [
        { init: 'R', label: 'Relaxation: progressive muscle relaxation' },
        { init: 'T', label: 'Thoughts: cognitive restructuring' },
        { init: 'M', label: 'Mindfulness: observe present-moment experience nonjudgmentally' },
        { init: 'B', label: 'Biofeedback: use measured body signals to practise regulation' }
      ]
    }
  ],

  sections: [
    {
      id: 'stress-as-transaction',
      heading: '1. Stress as an Interaction',
      content: `
Stress is often described as an outside force that simply happens to a person. The transactional model developed by psychologists Richard Lazarus and Susan Folkman offers a more dynamic view: stress involves an ongoing relationship between a person and their environment.

Imagine a balance scale. One side represents environmental demands, such as a work deadline, an examination, or an illness. The other represents the coping resources a person believes they can draw on, such as time, skills, support, information, and energy.

Stress may arise when a person appraises the demands as exceeding, or threatening to exceed, their available resources. The balance-scale image is a teaching metaphor: stress is not determined by the event alone, and the person's appraisal and circumstances can change over time.
`
    },
    {
      id: 'primary-appraisal',
      heading: '2. Primary Appraisal: What Does This Situation Mean?',
      content: `
Primary appraisal is the initial evaluation of what an event means for a person. A situation may be judged as irrelevant, benign or positive, or potentially stressful.

If it is appraised as stressful, it may be understood as a threat, a harm or loss that has already occurred, or a challenge that may be manageable and offer an opportunity for growth. These interpretations can influence the emotional and behavioral response.

Appraisal is not necessarily a slow, deliberate process. It can happen quickly, and it may be revised as new information becomes available.
`
    },
    {
      id: 'secondary-appraisal',
      heading: '3. Secondary Appraisal: What Can I Do?',
      content: `
Secondary appraisal concerns the options and resources a person believes are available for responding. Questions may include: What can I do? What support can I access? Which parts of this situation are under my control?

A person may experience greater stress when demands seem high and coping options seem limited. Conversely, identifying a practical next step, gaining information, or receiving support may change the appraisal.

Primary and secondary appraisal are related and can influence each other. They are not rigid stages that always occur in a fixed order.
`
    },
    {
      id: 'problem-and-emotion-focused-coping',
      heading: '4. Problem-Focused and Emotion-Focused Coping',
      content: `
Coping includes the thoughts and actions used to manage a stressful situation. Two broad approaches are problem-focused coping and emotion-focused coping.

Problem-focused coping aims to change, reduce, or manage the stressor. A student who feels overwhelmed by an examination might create a realistic study schedule, identify weak topics, and seek clarification. This approach is especially useful when the stressor is changeable or partly under the person's influence.

Emotion-focused coping aims to regulate the emotional response to a situation. A patient waiting for important medical results may have little control over when the results arrive. Slow breathing, mindfulness, emotional support, or another appropriate calming strategy may help the patient manage the waiting period.

These approaches are not mutually exclusive. A person may use both, and the most useful strategy depends on the situation, available resources, and individual needs.
`
    },
    {
      id: 'matching-coping-to-control',
      heading: '5. Match the Coping Tool to the Situation',
      content: `
A practical question is: Which part of this situation can be influenced right now?

If a problem can be changed, consider actions that address it directly. If the situation cannot currently be changed, emotional regulation and support may help the person cope while they wait or adapt. When a situation has both controllable and uncontrollable parts, combine approaches.

The goal is not to force a person to feel positive or to imply that every stressor can be solved through attitude. The goal is to choose a response that fits the real circumstances and supports the person's functioning and wellbeing.
`
    },
    {
      id: 'psychological-hardiness',
      heading: '6. Psychological Hardiness: The Three Cs',
      content: `
Psychologist Suzanne Kobasa's concept of psychological hardiness is commonly described through three components, known as the three Cs.

Control is the belief that one's actions and decisions can make a difference in at least some parts of life. It does not mean having control over every outcome.

Commitment means staying engaged with meaningful activities, relationships, and responsibilities rather than becoming completely detached from them.

Challenge means viewing change and difficulty as part of life and, where appropriate, as opportunities to learn or develop. It does not mean denying danger or treating every hardship as beneficial.

Together, these orientations may support how a person appraises and responds to demanding circumstances.
`
    },
    {
      id: 'resilience',
      heading: '7. Resilience Is Dynamic',
      content: `
Resilience is the capacity to adapt, recover, or continue functioning during or after adversity. It is not simply a fixed trait that someone either has or lacks. Resilience can vary across situations and change with experience, resources, health, and support.

After a major stressor, trauma, or prolonged illness, recovery may involve time, practical assistance, treatment, and supportive relationships. Psychological flexibility, realistic expectations, and a reliable support system can contribute to adaptation.

Resilience does not mean that a person is unaffected by hardship. People can be resilient and still experience distress or need professional help.
`
    },
    {
      id: 'physiological-stress-response',
      heading: '8. The Body’s Stress Response',
      content: `
When a person perceives a threat, the sympathetic nervous system can activate the body's fight-or-flight response. Heart rate may increase, muscles may tense, and the body may become more prepared for rapid action.

This response can be useful in the short term. When arousal is intense, prolonged, or poorly matched to the situation, it may feel uncomfortable and interfere with rest, concentration, or daily functioning.

Many stress-management approaches aim to reduce excessive arousal or help a person respond to it more flexibly. The aim is not to eliminate every stress response, but to support regulation and recovery.
`
    },
    {
      id: 'progressive-muscle-relaxation',
      heading: '9. Progressive Muscle Relaxation',
      content: `
Progressive muscle relaxation (PMR), associated with physician Edmund Jacobson, involves deliberately tensing and then releasing different muscle groups. The person notices the contrast between tension and relaxation and practises letting unnecessary tension go.

A basic sequence is:
1. Choose a quiet, comfortable position.
2. Focus on one muscle group.
3. Gently tense it for a few seconds without causing pain.
4. Release the tension and notice the change.
5. Move to another muscle group, proceeding gradually through the body.

PMR may help some people recognize and reduce muscle tension and support a calmer state. It should be adapted or avoided for muscle groups where tensing could cause pain or worsen an injury. Its effects vary; it should not be described as automatically triggering the parasympathetic system or reliably lowering blood pressure in every person.
`
    },
    {
      id: 'cognitive-restructuring',
      heading: '10. Cognitive Restructuring',
      content: `
Cognitive restructuring is a strategy used in cognitive behavioral therapy (CBT). It helps a person notice distressing automatic thoughts, examine the evidence for and against them, and develop a more balanced interpretation.

For example, a student who receives a low examination score may think, “I am a complete failure.” Cognitive restructuring invites the student to examine whether one test can define their entire ability or identity.

A more balanced thought might be: “I did poorly on this test. It does not define my whole ability. I can review what went wrong and change how I prepare next time.”

The aim is not to replace every negative thought with forced optimism. It is to develop an interpretation that is realistic, evidence-based, and useful.
`
    },
    {
      id: 'mindfulness-based-stress-reduction',
      heading: '11. Mindfulness-Based Stress Reduction',
      content: `
Mindfulness-Based Stress Reduction (MBSR), developed by Jon Kabat-Zinn, is a structured approach that uses mindfulness practices to help people pay attention to present-moment experience with less automatic judgment.

Practices may include mindful breathing and body scans. These exercises invite a person to notice sensations, thoughts, and emotions as they arise, rather than immediately reacting to them.

Mindfulness does not mean ignoring pain or pretending distress is absent. It may help some people relate differently to difficult experiences. MBSR has been studied in settings including chronic pain and cancer care, but outcomes vary and it is not a substitute for appropriate medical or psychological treatment.
`
    },
    {
      id: 'biofeedback',
      heading: '12. Biofeedback: Making Body Signals Visible',
      content: `
Biofeedback uses sensors to measure selected physiological signals and display them to the person. Depending on the method, these may include muscle activity, heart rate or heart-rate variability, or skin conductance.

Seeing a signal in real time can help a person practise noticing how their body responds to stress and how it changes during a regulation exercise. The process can make otherwise hard-to-notice patterns more observable.

Biofeedback is a training approach, not a guarantee of control over every bodily response. Its usefulness depends on the measure, the training method, and the person's circumstances.
`
    },
    {
      id: 'clinical-tool-selection',
      heading: '13. Choosing an Appropriate Intervention',
      content: `
No single stress-management tool is best for every person or every situation. Consider the stressor, how controllable it is, the person's preferences and resources, and whether stress is interfering with health or daily life.

A practical sequence is:
- Identify the stressor and the person's appraisal of it.
- Clarify what is and is not currently controllable.
- Choose a coping approach that fits the situation.
- Practise a suitable skill, such as problem-solving, PMR, cognitive restructuring, mindfulness, or biofeedback.
- Review whether the approach is helping and adjust as needed.

Persistent, severe, or disabling distress may require assessment and support from a qualified health professional.
`
    },
    {
      id: 'integrated-stress-management',
      heading: '14. Putting the Model Together',
      content: `
The transactional model treats stress as an ongoing relationship between environmental demands and perceived coping resources. Appraisal influences how a person understands the situation; coping describes how they respond; and the results can change later appraisal.

For example, a student facing an examination may initially see the task as overwhelming. A realistic study plan can increase perceived resources and address part of the problem. If anxiety remains, a relaxation or mindfulness exercise may help the student manage arousal. After trying the plan, the student can review what worked and revise it.

The central skill is not to blame oneself for feeling stressed. It is to understand the situation, identify available resources, and choose a response that fits.
`
    }
  ],

  keyPoints: [
    'The transactional model describes stress as an ongoing interaction between a person and their environment.',
    'Stress may arise when demands are appraised as exceeding or threatening to exceed perceived coping resources.',
    'Primary appraisal considers what an event means; secondary appraisal considers available options and resources.',
    'Appraisal can be rapid and can change as circumstances or information change.',
    'Problem-focused coping aims to manage or change the stressor.',
    'Emotion-focused coping aims to regulate the emotional response to the stressor.',
    'Both coping approaches may be useful together; choose based on the situation and its controllability.',
    'Hardiness is commonly described through control, commitment, and challenge.',
    'Resilience is dynamic and does not mean being unaffected by adversity.',
    'The sympathetic stress response may increase heart rate and muscle tension as the body prepares for action.',
    'Progressive muscle relaxation uses deliberate tensing and releasing of muscle groups.',
    'Cognitive restructuring examines automatic thoughts and develops more balanced, evidence-based interpretations.',
    'MBSR uses present-moment awareness practices such as mindful breathing and body scans.',
    'Biofeedback displays measured physiological signals to support awareness and practice.',
    'No single stress intervention works for everyone; persistent or disabling distress may need professional support.'
  ],

  rapid: [
    { term: 'Stress', definition: 'A response shaped by the relationship between environmental demands and perceived coping resources.' },
    { term: 'Transactional model', definition: 'A model of stress as an ongoing person-environment interaction.' },
    { term: 'Primary appraisal', definition: 'Evaluation of what an event means for the person.' },
    { term: 'Secondary appraisal', definition: 'Evaluation of coping options and available resources.' },
    { term: 'Problem-focused coping', definition: 'Actions intended to change or manage the stressor.' },
    { term: 'Emotion-focused coping', definition: 'Strategies intended to regulate the emotional response.' },
    { term: 'Hardiness', definition: 'A psychological orientation described through control, commitment, and challenge.' },
    { term: 'Resilience', definition: 'The capacity to adapt or recover during or after adversity.' },
    { term: 'Fight-or-flight response', definition: 'A sympathetic nervous system response that prepares the body for action.' },
    { term: 'PMR', definition: 'Progressive muscle relaxation: systematically tensing and releasing muscle groups.' },
    { term: 'Cognitive restructuring', definition: 'Examining automatic thoughts and developing balanced, evidence-based alternatives.' },
    { term: 'MBSR', definition: 'Mindfulness-Based Stress Reduction, a structured mindfulness-based approach.' },
    { term: 'Biofeedback', definition: 'Using measured physiological signals to support awareness and regulation practice.' }
  ],

  animation: 'stress-appraisal-coping',

  quiz: [
    {
      question: 'According to the transactional model, stress is best understood as:',
      options: [
        'An external event that affects everyone in the same way',
        'An ongoing interaction between a person and their environment',
        'A sign that a person lacks resilience',
        'A response that can always be controlled by positive thinking'
      ],
      answer: 1,
      explanation: 'The transactional model emphasizes the relationship between environmental demands, personal appraisal, and perceived coping resources.'
    },
    {
      question: 'What is the main focus of primary appraisal?',
      options: [
        'Choosing a relaxation exercise',
        'Measuring heart rate',
        'Evaluating what an event means for the person',
        'Reviewing whether a coping strategy worked'
      ],
      answer: 2,
      explanation: 'Primary appraisal evaluates whether an event is irrelevant, benign or positive, or potentially stressful.'
    },
    {
      question: 'Secondary appraisal mainly concerns:',
      options: [
        'The meaning of an event',
        'The resources and options available for responding',
        'The person’s past medical diagnoses only',
        'Whether the event has already ended'
      ],
      answer: 1,
      explanation: 'Secondary appraisal considers what the person can do and what resources or support may be available.'
    },
    {
      question: 'A student creates a study schedule to address an upcoming examination. This is primarily:',
      options: [
        'Problem-focused coping',
        'Emotion-focused coping',
        'Biofeedback',
        'Primary appraisal'
      ],
      answer: 0,
      explanation: 'The student is taking direct action to manage the stressor.'
    },
    {
      question: 'A patient waiting for test results practises mindful breathing because the results cannot be changed or obtained immediately. This is an example of:',
      options: [
        'Problem-focused coping only',
        'Emotion-focused coping',
        'Avoidance in every circumstance',
        'Secondary appraisal alone'
      ],
      answer: 1,
      explanation: 'Mindful breathing may help regulate the emotional response while the patient waits.'
    },
    {
      question: 'Which statement about coping approaches is most accurate?',
      options: [
        'Only one coping approach should be used at a time',
        'Problem-focused coping is always superior',
        'Emotion-focused coping is useful only when a person is weak',
        'Both approaches may be combined and matched to the situation'
      ],
      answer: 3,
      explanation: 'The most useful approach depends on the stressor, its controllability, and the person’s needs.'
    },
    {
      question: 'Which set correctly names the three Cs of psychological hardiness?',
      options: [
        'Calm, confidence, control',
        'Control, commitment, challenge',
        'Coping, courage, compassion',
        'Challenge, certainty, concentration'
      ],
      answer: 1,
      explanation: 'Hardiness is commonly described through control, commitment, and challenge.'
    },
    {
      question: 'Which statement best describes resilience?',
      options: [
        'A fixed trait that never changes',
        'The absence of distress after adversity',
        'A capacity to adapt that can vary and develop over time',
        'The ability to solve every stressor independently'
      ],
      answer: 2,
      explanation: 'Resilience is dynamic and can be supported by experience, resources, and relationships.'
    },
    {
      question: 'The fight-or-flight response is associated with activation of the:',
      options: [
        'Sympathetic nervous system',
        'Digestive system only',
        'Skeletal system only',
        'Visual cortex'
      ],
      answer: 0,
      explanation: 'Sympathetic activation can prepare the body for action, including increasing heart rate and muscle tension.'
    },
    {
      question: 'What does progressive muscle relaxation involve?',
      options: [
        'Keeping every muscle contracted throughout the exercise',
        'Tensing and then releasing muscle groups in sequence',
        'Avoiding awareness of bodily sensations',
        'Increasing the intensity of stress deliberately'
      ],
      answer: 1,
      explanation: 'PMR involves noticing the contrast between tension and release across muscle groups.'
    },
    {
      question: 'The main goal of cognitive restructuring is to:',
      options: [
        'Replace every negative thought with a positive one',
        'Prove that stressful situations are not real',
        'Examine automatic thoughts and develop balanced interpretations',
        'Stop all thoughts from occurring'
      ],
      answer: 2,
      explanation: 'Cognitive restructuring evaluates thoughts against evidence and develops more realistic alternatives.'
    },
    {
      question: 'MBSR commonly includes practices such as:',
      options: [
        'Mindful breathing and body scans',
        'Avoiding all uncomfortable sensations',
        'Rapid muscle strengthening',
        'Testing memory under pressure'
      ],
      answer: 0,
      explanation: 'MBSR uses present-moment awareness practices, including mindful breathing and body scans.'
    },
    {
      question: 'What does biofeedback provide?',
      options: [
        'A guarantee that stress will disappear',
        'A diagnosis based on one body signal',
        'A way to display measured physiological signals during practice',
        'A method for controlling every involuntary body function'
      ],
      answer: 2,
      explanation: 'Biofeedback makes selected physiological signals observable so a person can practise responding to them.'
    },
    {
      question: 'Which is the most appropriate statement about stress interventions?',
      options: [
        'One technique is equally effective for everyone',
        'Interventions should be matched to the person and context',
        'Stress always means a person has failed to cope',
        'Professional support is never needed'
      ],
      answer: 1,
      explanation: 'Stress tools should fit the situation and the person; persistent or disabling distress may need professional assessment and support.'
    },
    {
      question: 'Which statement best summarizes the transactional view of stress?',
      options: [
        'Stress is determined entirely by the external event',
        'Stress can be eliminated by ignoring demands',
        'Stress involves appraisal, coping resources, and an ongoing person-environment relationship',
        'Stress is always harmful and should never occur'
      ],
      answer: 2,
      explanation: 'The model emphasizes the interaction between environmental demands, appraisal, and perceived resources, which can change over time.'
    }
  ]
};

export const lessons = [stressAppraisalCopingLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default stressAppraisalCopingLesson;
