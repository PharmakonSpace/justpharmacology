const healthMotivationAndBehaviorChange = {
  id: 'health-motivation-and-behavior-change',
  isNew: true,
  isLatest: true,
  badge: 'New Lesson',
  dateAdded: '2026-11-28',
  addedOrder: 0,
  categoryId: 'healthcare_psychology',
  topic: 'Health Motivation and Behaviour Change',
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

  steps: [
    {
      title: '🏔️ Foundations of Health Motivation',
      description:
        'Understand how basic physiological, safety, belonging, and psychological needs may influence an individual’s ability to prioritise health.'
    },
    {
      title: '🔥 Finding Intrinsic Motivation',
      description:
        'Explore Self-Determination Theory and the importance of autonomy, competence, and relatedness in sustaining healthy behaviour.'
    },
    {
      title: '💪 Building Self-Efficacy',
      description:
        'Understand how confidence in one’s ability to perform a behaviour influences initiation, persistence, and recovery after setbacks.'
    },
    {
      title: '🛡️ Understanding Fear and Health Decisions',
      description:
        'Explore Protection Motivation Theory and how threat appraisal and coping appraisal influence protective health behaviour.'
    },
    {
      title: '🌉 Bridging the Intention–Behaviour Gap',
      description:
        'Learn how the Health Action Process Approach, action planning, coping planning, and implementation intentions help convert intentions into action.'
    }
  ],

  frameworks: [
    {
      title: '🏔️ Maslow’s Hierarchy of Needs',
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
      title: '🔥 Self-Determination Theory (SDT)',
      description:
        'Deci and Ryan’s theory explains how the quality of motivation is influenced by the satisfaction of three basic psychological needs.',
      points: [
        'Autonomy: Feeling that behaviour is personally chosen.',
        'Competence: Feeling capable of performing the behaviour.',
        'Relatedness: Feeling respected, understood, and connected to others.'
      ]
    },
    {
      title: '💪 Bandura’s Self-Efficacy Theory',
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
      title: '🛡️ Protection Motivation Theory (PMT)',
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
      title: '🧭 Health Action Process Approach (HAPA)',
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
      title: '⚡ Implementation Intentions',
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
      heading: '🤔 Why Knowing Is Not Enough',
      content: `
👋 Meet Ravi.

Ravi is 52 and has type 2 diabetes. He knows he should take his medicine, walk daily and eat balanced meals. Yet most weeks, it does not happen.

Is Ravi lazy? Is he missing information? Or is something else going on? You will follow his story through this lesson.

🔍 Does this sound familiar?

- 🏃 Exercise: "I know it helps me, but I stay inactive."

- 🥗 Food: "I understand a balanced diet, but I often choose unhealthy options."

- 💊 Medicine: "I know I need it, but I miss doses."

- 🩺 Screening: "I know it matters, but I keep postponing it."

🧩 Behaviour is a puzzle with many pieces

- ❤️ Motivation: Do I want to do it?

- 💭 Beliefs: Do I think it will help?

- 💪 Confidence: Do I believe I can do it?

- 😟 Emotions: How do I feel about it?

- 👨‍👩‍👧 Surroundings: Do the people and places around me support it?

- 💰 Resources: Can I access and afford it?

- 🔁 Habits: Does it fit my daily routine?

💡 Big idea: Knowing what is healthy does not guarantee the motivation, confidence, opportunity or practical plan needed to do it.
      `
    },
    {
      id: 'maslow',
      heading: '🏔️ Maslow’s Hierarchy: Needs Come First',
      content: `
Abraham Maslow proposed the hierarchy of needs in the 1940s to explain human motivation. Picture a mountain with five levels, starting at the base.

⛰️ Climb the five levels

- 5️⃣ Self-actualisation: Personal growth, meaningful goals and fulfilment.

- 4️⃣ Esteem: Confidence, independence, achievement and respect.

- 3️⃣ Love and belonging: Family, friendship and social support.

- 2️⃣ Safety: Secure housing, money, physical safety and healthcare access.

- 1️⃣ Physiological: Food, water, sleep, breathing and other basic physical requirements.

🧠 Memory trick (bottom to top): "Please Save Lunch for Every Student" gives you Physiological, Safety, Love, Esteem and Self-actualisation.

🏥 Back to Ravi

Ravi is advised to follow a strict diet plan, but he struggles. The reason may not be a lack of knowledge. He could be facing any of these barriers.

- 🍚 Food insecurity: Not having reliable access to enough food.

- 💸 Money problems: Healthy options may feel out of reach.

- 🏚️ Unstable housing: Daily survival takes priority.

- 🛒 Limited access: Healthy food is hard to find nearby.

- 🙍 Little support: No one helps him stay on track.

These conditions are linked to the social determinants of health. Advice alone may be insufficient, so healthcare professionals should explore living conditions and practical barriers.

⚠️ Keep in mind: The hierarchy is a theory, not a fixed ladder. People may pursue several needs at the same time, and culture and circumstances shape priorities.

✏️ Quick check: A patient skips clinic visits because he cannot afford transport. Which level is most relevant?

✅ Answer: Safety needs, which include financial security and access to healthcare.
      `
    },
    {
      id: 'self-determination',
      heading: '🔥 Self-Determination Theory: Find Your Inner Drive',
      content: `
Edward Deci and Richard Ryan developed Self-Determination Theory (SDT). It asks an important question: not just how much motivation you have, but what kind.

⚖️ Three flavours of motivation

- 📢 Controlled extrinsic: "I take my medicine because my doctor insists."

- 🌱 Autonomous extrinsic: "I do not enjoy it, but I value what it does for my health."

- 😄 Intrinsic: "I walk because I love being outdoors."

Extrinsic motivation means acting for an outside outcome, such as a reward or avoiding criticism. It can help you get started. However, behaviour driven only by pressure may fade when the pressure disappears.

Intrinsic motivation means the activity itself is interesting, enjoyable or satisfying.

💡 Remember: A health behaviour does not need to be fun to last. Personally valuing it can also keep you going.

🔑 The three basic needs

- 🕹️ Autonomy: "I choose this." A professional discusses exercise options and the patient helps pick a realistic plan.

- 🛠️ Competence: "I can do this." A nurse demonstrates inhaler technique and the patient practises until confident.

- 🤝 Relatedness: "I am not alone." A professional listens carefully and shows empathy and respect.

🧠 Memory trick: Think "ARC" for Autonomy, Relatedness and Competence.

🏥 How professionals can help Ravi

- 🔀 Offer choices: Let him help decide the plan.

- 💬 Explain why: Share the reasons behind treatment.

- 🎯 Set realistic goals: Start with steps he can manage.

- 🧰 Build skills: Teach and practise together.

- 👂 Listen: Take his concerns seriously.

🌟 Goal: Move beyond telling patients what to do, and help them understand and personally value their health behaviours.
      `
    },
    {
      id: 'self-efficacy',
      heading: '💪 Self-Efficacy: The "I Can Do It" Factor',
      content: `
Albert Bandura introduced self-efficacy as a key part of Social Cognitive Theory.

💡 Definition: Self-efficacy is your belief in your ability to organise and carry out the actions needed to manage a particular situation.

It is task-specific. You may feel confident about managing your diet but unsure about exercising regularly.

🚦 What it influences

- ▶️ Starting: Will I try?

- ⚡ Effort: How hard will I work?

- ⏳ Persistence: How long will I continue when it gets difficult?

- 🔄 Setbacks: How will I respond, and will I try again?

🫁 Mini case: A patient with asthma knows inhaled medicine is important but is unsure how to use the inhaler. Even with high motivation, this doubt can interfere with correct use. Demonstration, supervised practice and constructive feedback can help.

🌟 Bandura’s four sources of confidence

- 🏆 Mastery experiences: "I did it!" A patient practises and correctly demonstrates inhaler technique. This is an important source of confidence.

- 👀 Vicarious experiences: "They did it, so maybe I can." A newly diagnosed patient watches another patient use an insulin pen.

- 🗣️ Verbal persuasion: "Someone I trust says I can." A professional says, "You performed the technique correctly today. Continue practising this way."

- 💓 Physical and emotional states: "What is my body telling me?" A person may read mild nervousness during exercise as proof of inability.

A professional can explain that mild nervousness or a faster heart rate may occur during activity, while also teaching which symptoms need medical assessment.

🩺 Where it is used

- 🩸 Long-term care: Diabetes self-management and rehabilitation.

- 💊 Treatment skills: Medicine administration and inhaler technique.

- 🌿 Lifestyle change: Stopping smoking, physical activity and diet.

⚠️ Keep in mind: Self-efficacy is an important predictor, but not the only one. Motivation, access, money, illness severity, social support and environmental barriers also matter.

✏️ Quick check: Ravi watches a neighbour check his blood glucose and thinks, "I can do that too." Which source is this?

✅ Answer: Vicarious experience.
      `
    },
    {
      id: 'protection-motivation',
      heading: '🛡️ Protection Motivation Theory: Does Fear Work?',
      content: `
Protection Motivation Theory (PMT), associated with Ronald Rogers, explains how people respond to information about health threats.

When facing a threat, the mind weighs two big questions.

🚨 Question 1: How big is the danger? (Threat appraisal)

- 🔥 Perceived severity: How serious is it? For example, uncontrolled high blood pressure may lead to serious heart and blood vessel problems.

- 🎯 Perceived vulnerability: How likely is it to happen to me? For example, a person with several risk factors sees a higher chance of heart disease.

🧰 Question 2: Can I handle it? (Coping appraisal)

- ✅ Response efficacy: Will the action work? For example, "Stopping smoking can reduce my future health risks."

- 💪 Self-efficacy: Can I do it? For example, "I can follow a structured plan to stop smoking."

- 💸 Response costs: What makes it hard? For example, medicine costs or difficulty attending appointments.

🔀 Two possible paths

- 🟢 Adaptive response: A serious threat plus confidence in a workable solution encourages protective action.

- 🔴 Maladaptive response: A serious threat with no believable way to cope may lead to distress, avoidance or denial.

😨 Fear appeals

Tobacco warnings and messages about the complications of diabetes or high blood pressure may use fear. However, fear alone does not guarantee behaviour change.

If Ravi hears only about serious complications, with no guidance on food, medicine, monitoring or follow-up, he may feel anxious and still not know what to do.

📋 A better health message includes

- 1️⃣ Facts: Accurate information about the threat.

- 2️⃣ Direction: Clear recommendations.

- 3️⃣ Method: Practical instructions.

- 4️⃣ Confidence: Support to build self-belief.

- 5️⃣ Access: Reachable treatment and follow-up.

💡 Takeaway: Explain the risk, and also show what the person can realistically do about it.
      `
    },
    {
      id: 'intention-behavior-gap',
      heading: '🌉 Mind the Gap: From Intention to Action',
      content: `
"I will start exercising from Monday." Then Monday comes and goes.

The intention–behaviour gap is the difference between intending to do something and actually doing it.

🕳️ How the gap looks

- 🏃 Exercise: Planning to start, then postponing again.

- 💊 Medicine: Meaning to take it regularly, then forgetting.

- 🚭 Smoking: Deciding to stop, then continuing.

- 📅 Screening: Planning to go, but never booking.

Practical barriers, competing priorities, emotions and distractions can all get in the way.

🧭 The bridge: Health Action Process Approach (HAPA)

Ralph Schwarzer developed HAPA to explain how people move from motivation to lasting health behaviour. It has two broad phases.

🟦 Phase A: Motivational (deciding to change)

- ⚠️ Risk perception: "Am I at risk?"

- 🎁 Expected outcomes: "What will I gain or lose?"

- 💪 Action self-efficacy: "Can I get started?"

Example: A patient understands the risks of inactivity and decides to start exercising.

🟩 Phase B: Volitional (making it happen)

- 🗓️ Action planning: What will I do, and when, where and how? For example, "I will walk for 20 minutes in the nearby park on Monday, Wednesday and Friday mornings."

- 🌧️ Coping planning: What could stop me? For example, "If it rains in the morning, I will walk indoors for 20 minutes instead."

- 📈 Action control: Am I on track? For example, record each completed session in a weekly activity tracker.

- 🔁 Maintenance self-efficacy: "I can keep going, even when it is difficult."

- 🪃 Recovery self-efficacy: "I missed a busy week, but I can restart next week."

💡 Takeaway: Deciding to change is only the start. Planning, monitoring and handling obstacles matter too.
      `
    },
    {
      id: 'implementation-intentions',
      heading: '⚡ If–Then Plans: Small Formula, Useful Tool',
      content: `
Psychologist Peter Gollwitzer developed implementation intentions to help people turn goals into action.

🧪 The formula: IF this situation happens, THEN I will do this action.

🆚 Spot the difference

- ❌ Vague: "I will become healthier."

- ✅ Specific: "If I finish dinner, then I will take my planned short walk."

📌 Four real-life examples

- 💊 Medicine: If I finish brushing my teeth in the morning, then I will take my prescribed morning medicine.

- 🏃 Activity: If it is a planned walking morning, then I will put on my shoes and begin my walk.

- 🥗 Eating: If I prepare lunch for work, then I will include the vegetables in my diet plan.

- 📅 Appointment: If I get a follow-up reminder, then I will confirm the visit or contact the clinic.

🚀 Why they can help

- 🧠 Fewer decisions: The choice is made in advance.

- 🔔 Familiar cues: A known moment prompts the action.

- 🎯 Clarity: You know exactly what to do.

- 🛣️ Readiness: You can respond to predictable situations.

- 🔁 Consistency: Repeating the plan supports a routine.

🔗 Habit stacking

This practical approach links a new behaviour to a routine you already have.

- 🪥 Existing habit: Brushing teeth.

- 💊 New behaviour: Taking prescribed medicine.

- 📝 Plan: "After brushing my teeth in the morning, I will take my prescribed medicine."

⚠️ Medicine safety: Always follow the prescribed dose and timing. A habit cue is only a reminder and does not permit changing the schedule.

✍️ Your turn: Pick one small health goal and complete this sentence. "If ______, then I will ______."
      `
    },
    {
      id: 'integrated-clinical-application',
      heading: '🩺 Case Study: Helping Ravi Step by Step',
      content: `
Ravi understands the importance of medicine, activity and diet, but struggles to follow his treatment plan. Each theory helps uncover a different barrier.

🗺️ Six-step care journey

- 1️⃣ Check basic needs (Maslow): Does Ravi have food, stable housing, money and access to healthcare?

- 2️⃣ Support choice (SDT): Ravi helps set realistic food and activity goals, with support for autonomy, competence and relatedness.

- 3️⃣ Build confidence (Self-efficacy): He watches demonstrations and practises glucose monitoring and medicine tasks under supervision.

- 4️⃣ Explain risk and solutions (PMT): The professional discusses possible complications along with clear, achievable ways to reduce risk.

- 5️⃣ Make a plan (HAPA): Ravi plans his medicine, meals, activity and glucose checks.

- 6️⃣ Add cues (If–then plans): Daily routines and reminders support the prescribed treatment.

📝 Ravi’s if–then plans

- 🍳 Morning: If I finish breakfast, then I will follow my prescribed morning medicine schedule.

- 🌧️ Rainy day: If heavy rain stops my usual walk, then I will use the indoor activity approved for me.

⚠️ Individual care matters: Medicine schedules, exercise advice and diet plans must suit the patient’s medical condition and professional guidance.

💬 Discuss: Which barrier would you explore first with Ravi, and why?
      `
    },
    {
      id: 'comparison',
      heading: '📊 Five Theories at a Glance',
      content: `
Each theory explains a different part of behaviour change. Think of each one as answering its own question.

- 🏔️ Maslow’s Hierarchy: "Are my needs met?" It focuses on five levels of human needs.

- 🔥 Self-Determination Theory: "Why am I doing this?" It focuses on autonomy, competence and relatedness.

- 💪 Self-Efficacy (Social Cognitive Theory): "Can I do it?" It focuses on belief in personal ability.

- 🛡️ Protection Motivation Theory: "Should I protect myself, and can I?" It focuses on threat and coping appraisal.

- 🧭 HAPA: "How do I turn my decision into action?" It focuses on motivational and volitional phases.

➕ Bonus tool

- ⚡ Implementation intentions: "What exactly will I do when the moment comes?" They link a specific cue to a planned action.

🤝 Together, these ideas give a broader understanding of health behaviour change.
      `
    },
    {
      id: 'summary',
      heading: '🎓 Wrap-Up: Key Takeaways',
      content: `
- 🏔️ Maslow: Basic, safety, belonging, esteem and growth needs influence motivation.

- 🔥 SDT: Autonomy, competence and relatedness support self-driven motivation.

- 💪 Self-efficacy: Confidence affects starting, persisting and recovering from setbacks.

- 🛡️ PMT: People weigh the threat and their ability to cope with it.

- 🧭 HAPA: First form an intention, then translate it into action.

- ⚡ If–then plans: Connect a specific situation with a planned behaviour.

🌟 Final thought: Knowing is not the same as doing.

Lasting health behaviour needs motivation, confidence, opportunity, practical planning and continued support.

✍️ Reflect: Which one health habit would you like to improve, and which idea from this lesson will you try first?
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
  id: 'health-motivation-and-behavior-change',
  title: 'Health Motivation and Behaviour Change'
};

export default healthMotivationAndBehaviorChange;