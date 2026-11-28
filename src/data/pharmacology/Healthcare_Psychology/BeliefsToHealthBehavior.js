// BeliefsToHealthBehavior.js

export const beliefsToHealthBehaviorLesson = {
  id: 'beliefs-to-health-behavior',
  isNew: true,
  isLatest: true,
  badge: 'NEW LESSON',
  dateAdded: '2026-11-28',
  addedOrder: 17,
  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'The Health Belief Model: From Beliefs to Health Behavior',
  subtitle:
    'Understanding why people act on—or struggle to follow—health advice',
  level: 'Beginner',
  time: '16–20 min',
  description:
    'Explore how perceived health risks, expected benefits, barriers, cues, and confidence shape health behavior. Learn how clinicians can use the Health Belief Model to identify obstacles and support practical change.',
  video: {
    youtubeId: 'CiqrcJthrDk',
    title: 'The Health Belief Model: From Beliefs to Health Behavior',
  },

  stepsTitle: 'Five-Stage Clinical Health Belief Sequence',
  stepsIcon: '🩺',
  steps: [
    {
      title: 'The health behavior dilemma',
      content:
        'People may understand health advice yet find it difficult to act on it. Health behavior is influenced not only by medical facts, but also by how a person interprets risk, benefits, and the circumstances of daily life.',
    },
    {
      title: 'The Health Belief Model',
      content:
        'The Health Belief Model (HBM) is a framework for understanding how beliefs about a health threat and a recommended action can influence behavior. It grew out of public-health research in the 1950s, including efforts to understand participation in tuberculosis screening.',
    },
    {
      title: 'Six cognitive constructs',
      content:
        'The model examines perceived susceptibility, perceived severity, perceived benefits, perceived barriers, cues to action, and self-efficacy. Together, these constructs help explain why a person may consider, begin, or struggle to maintain a health behavior.',
    },
    {
      title: 'Use the model in clinical practice',
      content:
        'Clinicians can ask targeted questions to discover what is getting in the way. The response should address the identified barrier, clarify benefits, provide a useful cue, or build confidence with practical support.',
    },
    {
      title: 'Understand the model’s limits',
      content:
        'Beliefs matter, but behavior is also shaped by emotion, social and economic context, habits, and unexpected events. HBM can guide a conversation; it cannot fully predict or guarantee behavior change.',
    },
  ],

  frameworks: [
    {
      id: 'health-belief-model',
      name: 'The Health Belief Model (HBM)',
      context:
        'A health-behavior framework that considers how people perceive a health threat and evaluate a recommended action.',
      items: [
        {
          init: 'Susceptibility',
          label:
            'Perceived susceptibility: How likely a person believes they are to experience a condition or health problem.',
        },
        {
          init: 'Severity',
          label:
            'Perceived severity: How serious a person believes the condition and its consequences would be.',
        },
        {
          init: 'Benefits',
          label:
            'Perceived benefits: How much a person believes the recommended action will reduce risk or improve health.',
        },
        {
          init: 'Barriers',
          label:
            'Perceived barriers: The physical, financial, emotional, social, or practical obstacles a person expects.',
        },
        {
          init: 'Cues',
          label:
            'Cues to action: Internal or external prompts that help trigger a health-related action.',
        },
        {
          init: 'Self-Efficacy',
          label:
            'Self-efficacy: A person’s confidence that they can carry out the recommended behavior.',
        },
      ],
    },
    {
      id: 'clinical-application',
      name: 'A Practical Clinical Conversation',
      context:
        'Use open, non-judgmental questions to identify what the patient believes and what support may help.',
      items: [
        {
          init: '1. Beliefs',
          label:
            'Explore beliefs: Ask what the patient thinks could happen, how serious it feels, and what they expect treatment to do.',
        },
        {
          init: '2. Obstacles',
          label:
            'Identify obstacles: Ask about cost, side effects, access, complexity, stigma, and competing responsibilities.',
        },
        {
          init: '3. Support',
          label:
            'Agree on support: Choose a realistic next step, a useful reminder or cue, and any help needed to make the action manageable.',
        },
      ],
    },
  ],

  sections: [
    {
      id: 'health-behavior-dilemma',
      heading: '1. The gap between medical facts and personal reality',
      content: `
Health psychology highlights an important point: people do not make health decisions by reading medical data or statistics alone. Their behavior is also shaped by how they understand and experience a health threat.

Two people can receive the same information and respond differently. One may feel personally at risk; another may believe the problem is unlikely to affect them. One may see a treatment as worthwhile; another may focus on its cost, side effects, or inconvenience.

The transcript introduces this as a tension between objective facts and subjective reality. A person’s perception may not match their measured medical risk, but it can still influence what they do.

The Health Belief Model helps organize these perceptions so a clinician can ask better questions and respond to the person’s actual concerns.
      `,
    },
    {
      id: 'origins-of-hbm',
      heading: '2. What is the Health Belief Model?',
      content: `
The Health Belief Model (HBM) developed from public-health research in the 1950s. Researchers, including Godfrey Hochbaum, Irwin Rosenstock, and Stephen Kegeles, studied why people did or did not take part in recommended health actions. Tuberculosis screening programs, including chest X-ray screening, were an important part of this early context.

HBM offers a way to examine how people think about a health threat and a recommended action. It considers perceived risk and seriousness, the expected value of acting, obstacles that may stand in the way, prompts that encourage action, and confidence in being able to act.

The model is a framework for understanding behavior—not a guarantee that a person will act in a particular way.
      `,
    },
    {
      id: 'six-constructs',
      heading: '3. The six constructs of HBM',
      content: `
**1. Perceived susceptibility**

This is a person’s belief about how likely they are to experience a condition. For example, someone with high blood pressure may feel well because there are no obvious symptoms and may therefore underestimate their personal risk. High blood pressure can still cause harm without noticeable symptoms, so clinicians should explain risk clearly and check what the person understands.

**2. Perceived severity**

This is how serious a person believes the condition and its consequences may be. A person with diabetes may be more concerned after learning that poorly controlled blood glucose can contribute to serious complications, including vision or kidney problems. Discussing possible consequences should be accurate, relevant, and balanced—not used to frighten or shame the patient.

**3. Perceived benefits**

This is the person’s belief that a recommended action will help. A patient may need to understand what a medicine or behavior is intended to do, what benefit they can reasonably expect, and how it fits their care plan. For example, a clinician can explain the purpose of a prescribed medicine and address a patient’s questions about its expected benefit.

**4. Perceived barriers**

These are the obstacles a person expects to face. Barriers may be financial, physical, emotional, social, or logistical. Examples include medication cost, concern about side effects, difficulty getting to a clinic, stigma, or a complicated regimen.

The transcript emphasizes that barriers can outweigh perceived benefits. In practice, barriers are important to assess, but their influence varies from person to person and situation to situation.

**5. Cues to action**

These are prompts that help initiate a behavior. A cue may be an event—such as a family member experiencing a heart attack—or a practical reminder, such as a phone alarm to take a medicine. A cue can prompt action, but it does not remove other barriers or ensure that the action will continue.

**6. Self-efficacy**

Self-efficacy is confidence in one’s ability to carry out the behavior. A person may want to follow a treatment plan but feel unsure about how to use a dry-powder inhaler. Demonstration, practice, teach-back, and supportive feedback can help build the skills and confidence needed to use it correctly.

These constructs interact. A person may believe a health problem is serious and treatment is beneficial, yet still struggle to act if the treatment feels unaffordable, confusing, or difficult to manage.
      `,
    },
    {
      id: 'clinical-application',
      heading: '4. Applying HBM in clinical practice',
      content: `
The model can turn broad advice into focused questions. Instead of assuming a patient is careless or unmotivated, a healthcare professional can explore the patient’s understanding and circumstances.

**Questions that help identify the obstacle**

- Susceptibility: “What do you think your chances are of developing this problem?”
- Severity: “What concerns you most about this condition?”
- Benefits: “What do you understand this treatment is meant to help with?”
- Barriers: “What makes it difficult to take the medicine or attend appointments?”
- Cues to action: “What reminder or event might help you remember?”
- Self-efficacy: “How confident do you feel about doing this? What would make it easier?”

Once the obstacle is clearer, support can be tailored to it.

- If cost is a barrier, discuss affordable options, including suitable generic medicines when clinically appropriate.
- If the process feels complicated, work with the patient and care team to make the plan easier to understand and follow.
- If remembering is difficult, consider a reminder, routine, or medication organizer where appropriate.
- If confidence is low, demonstrate the task, invite practice, and agree on a manageable first step.

The aim is not to blame the patient. It is to understand what is making the recommended action difficult and collaborate on a realistic solution.
      `,
    },
    {
      id: 'limitations',
      heading: '5. Limitations: beliefs are not the whole story',
      content: `
HBM is useful, but it does not explain every part of health behavior.

**Emotion matters.** Fear, worry, denial, and other emotional responses can influence decisions. A person may avoid information because it feels overwhelming, even when they understand that the health issue is serious.

**Social and economic context matters.** Family expectations, work schedules, transport, access to care, and financial resources can affect what is possible. A person may believe treatment is important and still lack the practical means to follow through.

**Habits and routines matter.** People do not reconsider every action from scratch. Existing routines, competing demands, and unexpected events can interrupt a behavior.

**Intention does not always become action.** Health education may increase motivation, but motivation alone may not establish a lasting habit. A person can intend to exercise or take a medicine and still find it difficult to do so consistently.

For these reasons, HBM should be used alongside a broader understanding of the person’s circumstances. It helps structure a conversation, but it is not a complete or deterministic explanation of behavior.
      `,
    },
    {
      id: 'reflection',
      heading: 'Reflection: find the barrier, then plan the support',
      content: `
Think of one health-related habit that you have found difficult to follow.

Ask yourself:
1. How personally relevant or likely does the health concern feel to me?
2. How serious do I believe its consequences could be?
3. What benefit do I expect from the recommended action?
4. What barrier gets in the way most often?
5. What cue could remind me to act?
6. What small step or support would increase my confidence?

The purpose is not to judge yourself. It is to notice which factor may need attention and identify one practical change that could make the behavior easier.
      `,
    },
  ],

  keyPoints: [
    'Health behavior is influenced by personal perceptions as well as medical facts.',
    'The Health Belief Model grew out of 1950s public-health research, including tuberculosis screening.',
    'HBM has six constructs: perceived susceptibility, perceived severity, perceived benefits, perceived barriers, cues to action, and self-efficacy.',
    'A person may recognize a health threat but still face barriers that make action difficult.',
    'Cues can prompt action, while self-efficacy concerns confidence in carrying it out.',
    'Clinicians can use targeted, non-judgmental questions to identify barriers and tailor support.',
    'HBM is useful but incomplete: emotion, social and economic context, habits, and unexpected events also shape behavior.',
  ],

  rapid: [
    {
      term: 'HBM',
      meaning: 'Health Belief Model',
    },
    {
      term: 'Perceived susceptibility',
      meaning: 'Belief about the likelihood of experiencing a health problem',
    },
    {
      term: 'Perceived severity',
      meaning: 'Belief about how serious the condition and its consequences may be',
    },
    {
      term: 'Perceived benefits',
      meaning: 'Belief that a recommended action will help',
    },
    {
      term: 'Perceived barriers',
      meaning: 'Expected obstacles to taking the recommended action',
    },
    {
      term: 'Cues to action',
      meaning: 'Prompts that help trigger a health behavior',
    },
    {
      term: 'Self-efficacy',
      meaning: 'Confidence in one’s ability to carry out the behavior',
    },
  ],

  animation: 'health-belief-model',

  quiz: [
    {
      question: 'What central problem does the Health Belief Model help explain?',
      options: [
        'Why people always follow medical advice',
        'Why people may understand health advice but not act on it',
        'Why medical tests are never reliable',
        'Why all patients respond to treatment in the same way',
      ],
      answer: 1,
      explanation:
        'HBM helps explain how beliefs about risk, benefits, barriers, prompts, and confidence can influence health behavior.',
    },
    {
      question: 'Which historical context helped motivate early HBM research?',
      options: [
        'Tuberculosis screening programs in the 1950s',
        'The invention of the first antibiotic',
        'The introduction of online medical records',
        'The development of modern intensive care',
      ],
      answer: 0,
      explanation:
        'Early public-health research examined participation in recommended actions, including tuberculosis screening.',
    },
    {
      question: 'What does perceived susceptibility refer to?',
      options: [
        'How difficult treatment is to access',
        'How likely a person believes they are to experience a condition',
        'How much a person trusts a clinician',
        'How serious a person believes a condition is',
      ],
      answer: 1,
      explanation:
        'Perceived susceptibility is a person’s belief about their likelihood of experiencing a health problem.',
    },
    {
      question: 'A patient believes diabetes complications could be serious. Which construct does this reflect?',
      options: [
        'Perceived severity',
        'Cues to action',
        'Self-efficacy',
        'Perceived barriers',
      ],
      answer: 0,
      explanation:
        'Perceived severity concerns how serious a person believes the condition and its consequences may be.',
    },
    {
      question: 'Which example best represents perceived benefits?',
      options: [
        'A patient expects a prescribed treatment to help manage a condition',
        'A patient cannot afford transport to a clinic',
        'A phone alarm rings at a scheduled time',
        'A patient feels unsure how to use an inhaler',
      ],
      answer: 0,
      explanation:
        'Perceived benefits are beliefs about the value or helpfulness of the recommended action.',
    },
    {
      question: 'Which is an example of a perceived barrier?',
      options: [
        'Believing a condition could become serious',
        'A reminder from a family member',
        'Concern about medicine cost or side effects',
        'Confidence in using a device correctly',
      ],
      answer: 2,
      explanation:
        'Cost and concerns about side effects are examples of expected obstacles.',
    },
    {
      question: 'A phone alarm reminds someone to take a medicine. Which construct is illustrated?',
      options: [
        'Perceived severity',
        'Cue to action',
        'Perceived susceptibility',
        'Perceived benefit',
      ],
      answer: 1,
      explanation:
        'A cue to action is a prompt that helps initiate a behavior.',
    },
    {
      question: 'A patient wants to use an inhaler but is unsure how. Which construct is most directly involved?',
      options: [
        'Self-efficacy',
        'Perceived severity',
        'Perceived susceptibility',
        'Cue to action',
      ],
      answer: 0,
      explanation:
        'Self-efficacy concerns confidence in being able to perform the behavior.',
    },
    {
      question: 'What is a useful response when a clinician identifies medication cost as a barrier?',
      options: [
        'Assume the patient is not motivated',
        'Discuss suitable affordable options with the patient and care team',
        'Repeat the same instruction more forcefully',
        'Avoid asking about cost again',
      ],
      answer: 1,
      explanation:
        'A practical response addresses the barrier, including discussing appropriate affordable options.',
    },
    {
      question: 'Why should clinicians avoid assuming that a patient is careless when treatment is not followed as planned?',
      options: [
        'Because barriers and circumstances may make the plan difficult',
        'Because patients never understand instructions',
        'Because health advice has no effect on behavior',
        'Because reminders always solve the problem',
      ],
      answer: 0,
      explanation:
        'The model encourages clinicians to explore beliefs and obstacles rather than blame the patient.',
    },
    {
      question: 'Which statement best describes a limitation of HBM?',
      options: [
        'It explains every health behavior with certainty',
        'It considers only medication cost',
        'It may not fully account for emotion, context, and habit',
        'It does not include beliefs about risk',
      ],
      answer: 2,
      explanation:
        'HBM is useful but does not capture every emotional, social, economic, or habitual influence on behavior.',
    },
    {
      question: 'What is the main purpose of using HBM in a clinical conversation?',
      options: [
        'To label patients as compliant or non-compliant',
        'To identify beliefs and obstacles that may shape behavior',
        'To replace clinical judgment',
        'To predict behavior with certainty',
      ],
      answer: 1,
      explanation:
        'HBM can structure questions that help identify what the patient believes and what support may be useful.',
    },
  ],
};

export const lessons = [beliefsToHealthBehaviorLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology',
};

export default beliefsToHealthBehaviorLesson;
