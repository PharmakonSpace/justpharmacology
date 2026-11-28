const transtheoreticalModelAdherenceLesson = {
  id: 'transtheoretical-model-treatment-adherence-and-relapse-prevention',
  isNew: true,
  isLatest: true,
  badge: 'Clinical Psychology',
  dateAdded: '2026-11-28',
  addedOrder: 15,

  categoryId: 'healthcare_psychology',
  topic: 'Healthcare Psychology',
  title: 'Transtheoretical Model, Treatment Adherence & Relapse Prevention',
  subtitle:
    'Understanding Readiness for Change, Motivational Interviewing, Habit Formation, and the Psychology of Relapse',
  level: 'Beginner',
  time: '30–35 min',

  description:
    'Learn why patients struggle to follow treatment recommendations and how clinicians can support sustainable health behaviour change. Explore the five stages of the Transtheoretical Model, motivational interviewing, OARS communication skills, Marlatt’s relapse prevention model, the Abstinence Violation Effect, cognitive reframing, and Ellis’s ABCDE framework.',

  video: {
    youtubeId: 'i1t_IdXCONg',
    title: 'Transtheoretical Model, Motivational Interviewing and Relapse Prevention'
  },

  stressSteps: [
    {
      title: 'Recognise the adherence barrier',
      description:
        'Understand why knowledge and medical advice alone may not produce behaviour change.',
      detail:
        'A patient may understand the benefits of treatment but still feel uncertain, afraid, unmotivated, or unable to overcome practical barriers.'
    },
    {
      title: 'Identify readiness for change',
      description:
        'Use the five stages of the Transtheoretical Model to understand the patient’s current readiness.',
      detail:
        'Explore whether the patient is not considering change, thinking about it, preparing, actively changing, or maintaining the new behaviour.'
    },
    {
      title: 'Build motivation collaboratively',
      description:
        'Use motivational interviewing and OARS to explore ambivalence and strengthen the patient’s own reasons for change.',
      detail:
        'Ask open-ended questions, affirm strengths, reflect concerns, and summarise the patient’s motivations without lecturing or forcing agreement.'
    },
    {
      title: 'Plan and practise behaviour change',
      description:
        'Convert motivation into realistic actions, routines, and environmental support.',
      detail:
        'Develop a practical plan with achievable goals, reminders, coping strategies, and solutions to anticipated barriers.'
    },
    {
      title: 'Prevent and learn from relapse',
      description:
        'Recognise high-risk situations, respond constructively to lapses, and rebuild confidence.',
      detail:
        'A lapse does not automatically mean complete relapse. Analyse the trigger, learn from the experience, and adjust the plan.'
    }
  ],

  frameworks: [
    {
      id: 'ttm',
      title: 'Transtheoretical Model (TTM)',
      subtitle: 'Five stages of behaviour change',
      description:
        'The model explains how people move through different levels of readiness when changing a health behaviour.',
      steps: [
        {
          name: 'Precontemplation',
          detail:
            'The person is not currently intending to change, commonly within the next six months.'
        },
        {
          name: 'Contemplation',
          detail:
            'The person recognises a possible need for change and is considering it, commonly within six months.'
        },
        {
          name: 'Preparation',
          detail:
            'The person intends to act soon, commonly within 30 days, and may already be taking small preliminary steps.'
        },
        {
          name: 'Action',
          detail:
            'The person has recently made observable changes in behaviour, generally for less than six months.'
        },
        {
          name: 'Maintenance',
          detail:
            'The person has sustained the behaviour change, generally for more than six months, and is working to prevent a return to the old pattern.'
        }
      ],
      takeaway:
        'Behaviour change is dynamic. People may move forward, move backward, or revisit stages more than once.'
    },
    {
      id: 'decisional-balance',
      title: 'Decisional Balance',
      subtitle: 'Weighing the advantages and disadvantages of change',
      description:
        'People compare the perceived benefits and costs of changing their behaviour. Their balance of perceived pros and cons can influence readiness.',
      steps: [
        {
          name: 'Perceived pros',
          detail:
            'Benefits such as better health, fewer complications, improved quality of life, and greater independence.'
        },
        {
          name: 'Perceived cons',
          detail:
            'Costs such as side effects, inconvenience, financial burden, fear, discomfort, or disruption of routine.'
        },
        {
          name: 'Explore the balance',
          detail:
            'Help the patient express what matters to them and explore concerns without imposing the clinician’s priorities.'
        }
      ],
      takeaway:
        'The clinician should understand the patient’s perspective rather than assume that medical benefits automatically outweigh every perceived cost.'
    },
    {
      id: 'mi-spirit',
      title: 'Motivational Interviewing Spirit',
      subtitle: 'PACE',
      description:
        'Motivational interviewing is a collaborative communication approach that helps people explore ambivalence and strengthen their own motivation.',
      steps: [
        {
          name: 'Partnership',
          detail:
            'Work with the patient rather than treating them as a passive recipient of instructions.'
        },
        {
          name: 'Acceptance',
          detail:
            'Respect the patient’s autonomy, worth, and right to make informed choices.'
        },
        {
          name: 'Compassion',
          detail:
            'Prioritise the patient’s wellbeing and respond with empathy.'
        },
        {
          name: 'Evocation',
          detail:
            'Draw out the patient’s own reasons, values, strengths, and ideas for change.'
        }
      ],
      takeaway:
        'The clinician guides the conversation while the patient remains an active participant in deciding whether and how to change.'
    },
    {
      id: 'oars',
      title: 'OARS Micro Skills',
      subtitle: 'Essential motivational interviewing communication skills',
      description:
        'OARS provides a practical set of communication techniques for exploring concerns and supporting change.',
      steps: [
        {
          name: 'O — Open-ended questions',
          detail:
            'Invite the patient to explain their thoughts and concerns in their own words.'
        },
        {
          name: 'A — Affirmations',
          detail:
            'Recognise genuine strengths, efforts, abilities, and previous successes.'
        },
        {
          name: 'R — Reflective listening',
          detail:
            'Reflect or paraphrase what the patient communicates to demonstrate understanding and explore meaning.'
        },
        {
          name: 'S — Summarising',
          detail:
            'Bring together important concerns, values, reasons for change, and possible next steps.'
        }
      ],
      takeaway:
        'OARS helps reduce the pressure of direct persuasion and encourages the patient to express their own motivation.'
    },
    {
      id: 'marlatt',
      title: 'Marlatt’s Relapse Prevention Model',
      subtitle: 'Understanding high-risk situations and lapses',
      description:
        'The model explains how high-risk situations, coping responses, and self-efficacy can influence whether a lapse develops into a sustained return to an old behaviour.',
      steps: [
        {
          name: 'High-risk situation',
          detail:
            'An external or internal trigger creates a challenge, such as stress, travel, social pressure, or a disrupted routine.'
        },
        {
          name: 'Coping response',
          detail:
            'The person uses an available coping strategy, or struggles because a suitable response is not available.'
        },
        {
          name: 'Self-efficacy',
          detail:
            'Confidence in the ability to maintain the desired behaviour may increase or decrease depending on the situation and response.'
        },
        {
          name: 'Lapse',
          detail:
            'A temporary deviation from the intended behaviour occurs.'
        },
        {
          name: 'Recovery or relapse',
          detail:
            'The person can learn from the lapse and resume the plan, or the lapse may develop into a sustained return to the previous pattern.'
        }
      ],
      takeaway:
        'A lapse does not have to become a relapse. Early coping and supportive responses can interrupt the sequence.'
    },
    {
      id: 'ave',
      title: 'Abstinence Violation Effect (AVE)',
      subtitle: 'When one slip becomes a reason to give up',
      description:
        'AVE describes a pattern in which a person responds to a lapse with guilt, self-blame, or all-or-nothing thinking, potentially increasing the likelihood of further lapses.',
      steps: [
        {
          name: 'A lapse occurs',
          detail:
            'The person misses a planned behaviour or temporarily returns to an old habit.'
        },
        {
          name: 'Self-blame develops',
          detail:
            'The person interprets the lapse as evidence of personal weakness or complete failure.'
        },
        {
          name: 'Self-efficacy falls',
          detail:
            'Confidence in the ability to continue the behaviour may decline.'
        },
        {
          name: 'Risk of continued abandonment',
          detail:
            'The person may think there is no point in continuing and return to the previous pattern.'
        },
        {
          name: 'Cognitive reframing',
          detail:
            'Reinterpret the lapse as a specific event that can be understood, addressed, and learned from.'
        }
      ],
      takeaway:
        'The lapse itself is not proof of failure. The response to the lapse can strongly influence what happens next.'
    },
    {
      id: 'abcde',
      title: 'Ellis’s ABCDE Framework',
      subtitle: 'Rational Emotive Behaviour Therapy (REBT)',
      description:
        'ABCDE helps identify and examine unhelpful beliefs that influence emotional and behavioural responses to difficult events.',
      steps: [
        {
          name: 'A — Activating event',
          detail:
            'An event occurs, such as receiving a new diagnosis or learning about an abnormal test result.'
        },
        {
          name: 'B — Belief',
          detail:
            'The person develops an interpretation or belief about the event.'
        },
        {
          name: 'C — Consequence',
          detail:
            'The belief contributes to emotional and behavioural consequences.'
        },
        {
          name: 'D — Disputation',
          detail:
            'The person examines the evidence and challenges rigid, unrealistic, or unhelpful beliefs.'
        },
        {
          name: 'E — Effective new belief',
          detail:
            'A more balanced and constructive belief supports healthier emotional and behavioural responses.'
        }
      ],
      takeaway:
        'The framework does not deny the difficulty of a medical diagnosis. It helps people respond to it with more flexible and realistic thinking.'
    }
  ],

  sections: [
    {
      id: 'why-adherence-is-difficult',
      heading: '1. Why Treatment Adherence Is Difficult',
      content: `
Treatment adherence refers to the extent to which a person's behaviour corresponds with an agreed treatment plan. It may involve taking medication, following dietary recommendations, attending appointments, exercising, monitoring symptoms, or making other recommended health changes.

A common mistake in healthcare is assuming that once a clinician gives advice, the patient will immediately follow it.

However, knowing what to do and feeling ready or able to do it are two different things.

A patient may understand that controlling blood pressure reduces the risk of cardiovascular complications but still avoid medication because of:

- Fear of side effects.
- Financial difficulties.
- Complicated medication schedules.
- Difficulty accessing healthcare.
- Cultural beliefs or personal preferences.
- Lack of noticeable symptoms.
- Previous negative experiences with treatment.
- Low confidence in their ability to maintain the routine.

For example, a person with hypertension may say:

"My blood pressure feels normal. I don't understand why I need to take a tablet every day."

The clinician may know that hypertension can cause complications without obvious symptoms. However, simply repeating this fact may not resolve the patient's concerns.

**Important distinction:** Non-adherence is not automatically intentional disobedience. It may be intentional, unintentional, or a combination of both.

The first step is to understand the reason behind the behaviour rather than blame the patient.
      `
    },
    {
      id: 'righting-reflex',
      heading: '2. The Righting Reflex: Why Lecturing Can Backfire',
      content: `
The righting reflex is the natural tendency of a healthcare professional to correct a problem immediately by giving advice, instructions, or arguments.

For example:

Patient: "I don't want to take this medicine because I am worried about its side effects."

Clinician: "You must take it. I have already explained why it is important."

The clinician may have good intentions, but the patient may feel unheard, pressured, or judged.

This can increase defensiveness and resistance.

A more collaborative response would be:

"I can understand why side effects concern you. Could you tell me which effects worry you most?"

This response opens a conversation instead of closing it.

**Clinical lesson:** Before trying to change a patient's behaviour, understand the patient's perspective and readiness for change.

Motivational interviewing is one approach designed to help clinicians do this.
      `
    },
    {
      id: 'ttm-overview',
      heading: '3. Transtheoretical Model (TTM): The Five Stages of Change',
      content: `
The Transtheoretical Model was developed through the work of James Prochaska and Carlo DiClemente, beginning in the late 1970s and early 1980s.

The model proposes that behaviour change often involves different stages of readiness rather than one immediate decision.

The five commonly described stages are:

1. Precontemplation.
2. Contemplation.
3. Preparation.
4. Action.
5. Maintenance.

The model also recognises that people may move backward and forward between stages. This is sometimes described as recycling through the stages.

For example, a person trying to stop smoking may:

- Initially have no intention of quitting.
- Begin thinking about the health consequences.
- Decide on a quit date.
- Stop smoking.
- Maintain abstinence.
- Experience a lapse during a stressful period.
- Reassess the situation and make another attempt.

This does not mean the person has made no progress.

**Important:** The time periods commonly associated with the stages are useful operational guidelines, not rigid biological rules. People do not all change at the same speed, and the model should not be used as a strict diagnostic classification.
      `
    },
    {
      id: 'precontemplation',
      heading: '4. Stage One — Precontemplation',
      content: `
In precontemplation, the person is not currently intending to change the behaviour, commonly within the next six months.

The person may:

- Not recognise the behaviour as a health concern.
- Underestimate the associated risks.
- Feel that the recommended treatment is unnecessary.
- Have experienced previous unsuccessful attempts.
- Feel discouraged or overwhelmed.
- Be unwilling to consider change at this time.

**Example: Hypertension**

Patient: "My blood pressure is fine. I feel completely normal, so I don't need tablets."

The patient may not understand that hypertension can remain asymptomatic while still increasing long-term health risks.

At this stage, forceful persuasion is unlikely to be helpful.

**Recommended clinical approach:**

- Explore what the patient already understands.
- Ask permission before providing information.
- Provide personalised and understandable risk information.
- Correct misconceptions respectfully.
- Explore the patient's concerns and priorities.
- Avoid arguments, threats, or judgement.

Example:

"Many people with high blood pressure feel perfectly well. Would it be okay if I explained why treatment may still be important even when there are no symptoms?"

The purpose is to increase awareness and create an opportunity for reflection, not to force an immediate commitment.
      `
    },
    {
      id: 'contemplation',
      heading: '5. Stage Two — Contemplation',
      content: `
In contemplation, the person recognises that change may be necessary and is considering making a change, commonly within the next six months.

However, the person may feel ambivalent.

Ambivalence means having both positive and negative feelings about the same decision.

**Example: Insulin treatment**

Patient: "I know insulin may help control my diabetes, but I am frightened of injections and worried about possible weight gain."

The patient sees potential benefits but also perceives important disadvantages.

The perceived advantages and disadvantages may feel closely balanced, although this is not a fixed requirement of the stage.

**Recommended clinical approach:**

Use motivational interviewing to explore both sides of the patient's ambivalence.

Possible questions:

- "What concerns you most about starting insulin?"
- "What benefits do you think treatment might offer?"
- "What would make this decision easier for you?"
- "How does managing your diabetes fit with the things that matter most to you?"

The clinician should not assume that the patient is simply being difficult.

The aim is to help the patient understand their own reasons for and against change, resolve concerns where possible, and make an informed decision.
      `
    },
    {
      id: 'preparation',
      heading: '6. Stage Three — Preparation',
      content: `
In preparation, the person intends to take action soon, commonly within the next 30 days, and may already be taking small preliminary steps.

The patient is moving from considering change towards planning it.

Examples:

- Buying a weekly medication organiser.
- Setting a medication reminder.
- Discussing concerns about side effects with a clinician.
- Arranging a smoking cessation consultation.
- Purchasing an appropriate smoking cessation aid after professional advice.
- Planning how to fit exercise into a weekly routine.

**Recommended clinical approach: Collaborative action planning**

The clinician and patient work together to develop a realistic plan.

A useful approach is to make the plan SMART:

- Specific: Clearly define the behaviour.
- Measurable: Decide how progress will be monitored.
- Achievable: Keep the action realistic.
- Relevant: Connect the action to the patient's health goals.
- Time-bound: Agree on a review date.

Example:

"I will use the medication reminder on my phone and take my prescribed evening medicine as directed. I will review how the routine is working with my healthcare professional in two weeks."

The clinician should also identify possible barriers before they occur.

For example:

- What happens if the patient travels?
- What if the medicine runs out?
- What if the patient experiences an adverse effect?
- What if the normal daily schedule changes?

Planning for barriers makes behaviour change more practical.
      `
    },
    {
      id: 'action',
      heading: '7. Stage Four — Action',
      content: `
In the action stage, the person has made observable changes to their behaviour.

In the commonly used TTM time framework, the new behaviour has generally been maintained for less than six months.

Examples include:

- Taking medication according to the agreed schedule.
- Following a planned smoking cessation programme.
- Attending scheduled exercise sessions.
- Making agreed dietary changes.
- Monitoring blood glucose as instructed.

Although the person has started changing, maintaining the new routine may require considerable conscious effort.

The patient may face:

- Forgetfulness.
- Side effects.
- Stress.
- Social pressure.
- Travel.
- Changes in daily routine.
- Difficulty seeing immediate benefits.

**Recommended clinical approach:**

- Reinforce genuine progress.
- Review practical barriers.
- Help the patient manage concerns and side effects.
- Encourage appropriate self-monitoring.
- Adjust the plan collaboratively when necessary.
- Recognise small improvements rather than expecting perfection.

Example:

"You have managed to follow the routine for the last two weeks despite a busy schedule. What has helped you most, and what might make it easier to continue?"

The objective is to support the new behaviour until it becomes more sustainable.
      `
    },
    {
      id: 'maintenance',
      heading: '8. Stage Five — Maintenance',
      content: `
In maintenance, the person has sustained the behaviour change, commonly for more than six months.

The main goal is to maintain progress and reduce the risk of returning to the previous behaviour.

The behaviour may become more familiar and require less conscious effort, although this does not happen automatically for everyone.

For example, a person who previously struggled to take medication may gradually incorporate it into an established morning routine.

However, life events can still disrupt a routine.

Potential high-risk situations include:

- Emotional stress.
- Travel.
- Holidays.
- Financial difficulties.
- Changes in work schedules.
- Family responsibilities.
- New health problems.
- Medication supply interruptions.

**Recommended clinical approach: Relapse prevention planning**

Help the patient identify situations that could interfere with the new behaviour.

Develop practical coping strategies.

Example:

"If I travel, I will check my medication supply before leaving and follow the storage and administration instructions provided by my healthcare professional."

The aim is not to create fear of relapse. It is to prepare the patient to respond confidently when difficulties occur.
      `
    },
    {
      id: 'stage-recycling',
      heading: '9. Recycling Through the Stages',
      content: `
One important feature of the Transtheoretical Model is that behaviour change is not always a straight line.

A person may move from:

Precontemplation → Contemplation → Preparation → Action → Maintenance.

However, they may also return to an earlier stage.

For example:

A patient successfully follows a treatment plan for several months but stops after experiencing a difficult period at work.

The clinician should not automatically assume that the patient has returned to the beginning.

Instead, explore:

- What changed?
- What made the behaviour difficult?
- What did the patient learn?
- What support would help now?
- Is the patient ready to restart the previous plan?

The person may return to preparation, action, or another stage depending on their current circumstances.

**Clinical takeaway:** A setback is an opportunity to reassess the plan, not a reason to label the patient as unsuccessful.
      `
    },
    {
      id: 'motivational-interviewing',
      heading: '10. Motivational Interviewing: Building Internal Motivation',
      content: `
Motivational interviewing (MI) is a collaborative, person-centred communication approach developed by William R. Miller and Stephen Rollnick.

It helps people explore and resolve ambivalence about behaviour change.

Traditional advice-giving may sound like:

"You need to exercise more and stop eating unhealthy food."

A motivational interviewing approach might sound like:

"What changes, if any, have you been thinking about making to improve your health?"

The difference is that MI does not rely on the clinician imposing reasons for change.

Instead, the clinician helps the patient identify their own reasons, values, and motivations.

The four elements of the MI spirit can be remembered using PACE:

**P — Partnership**

The clinician and patient work together.

**A — Acceptance**

The clinician respects the patient's autonomy, worth, and perspective.

**C — Compassion**

The clinician prioritises the patient's wellbeing.

**E — Evocation**

The clinician draws out the patient's own motivations and strengths.

Motivational interviewing is not manipulation. It does not mean pressuring a patient into agreeing with the clinician.

The patient retains the right to make informed decisions, including declining treatment.
      `
    },
    {
      id: 'oars-skills',
      heading: '11. OARS: Four Essential Communication Skills',
      content: `
OARS is a practical set of communication skills used in motivational interviewing.

**O — Open-ended questions**

These encourage detailed answers rather than a simple yes or no.

Example:

"What makes it difficult for you to take your medicine regularly?"

**A — Affirmations**

These recognise the patient's genuine efforts, strengths, and abilities.

Example:

"You have already made an effort to understand your treatment, even though you have several concerns."

Affirmations should be sincere and specific, not artificial praise.

**R — Reflective listening**

The clinician reflects the meaning or feeling behind the patient's words.

Patient:

"I know I should exercise, but after work I feel completely exhausted."

Clinician:

"By the time your workday finishes, you have very little energy left for another activity."

This demonstrates understanding and gives the patient an opportunity to clarify their thoughts.

**S — Summarising**

The clinician brings together the important points discussed.

Example:

"So, improving your blood pressure is important to you because you want to remain healthy for your family. At the same time, you are concerned about medication side effects and remembering daily doses. Have I understood that correctly?"

**Why OARS matters**

These skills help patients feel heard and encourage them to explore their own reasons for change.

They also reduce the risk of the clinician falling into the righting reflex.
      `
    },
    {
      id: 'developing-discrepancy',
      heading: '12. Developing Discrepancy: Connecting Values with Behaviour',
      content: `
Developing discrepancy is an important motivational interviewing strategy.

It involves helping the patient recognise the difference between:

- What they value or want in life.
- What they are currently doing.
- How their current behaviour relates to their long-term goals.

For example:

A patient says:

"My greatest wish is to see my grandchildren grow up."

During the conversation, the patient also explains that they frequently miss prescribed cardiac medication because they dislike the side effects.

The clinician should not use the patient's family values to shame or frighten them.

Instead, the clinician might ask:

"How do you see your current treatment routine fitting with your goal of staying healthy and active with your family?"

This allows the patient to consider the connection themselves.

If the patient recognises a meaningful difference between their values and current behaviour, they may express change talk.

**Change talk** refers to patient statements that favour movement towards change.

Examples:

- "I want to improve my health."
- "I could try using a reminder."
- "I need to find a way to manage these side effects."
- "I think I am ready to discuss a treatment plan."

The goal is to support the patient's own motivation rather than manufacture guilt or pressure.
      `
    },
    {
      id: 'marlatt-relapse',
      heading: '13. Marlatt’s Relapse Prevention Model',
      content: `
G. Alan Marlatt and Judith Gordon developed an influential relapse prevention approach that examines how high-risk situations and coping responses affect the likelihood of returning to an unwanted behaviour.

The model is particularly associated with addictive behaviours, but its concepts can also help clinicians understand difficulties maintaining other health behaviours.

A central distinction is between a lapse and a relapse.

**Lapse**

A temporary or isolated deviation from the intended behaviour.

Example:

A patient who has been following an agreed exercise plan misses one session because of an unexpected work commitment.

**Relapse**

A more sustained return to the previous behaviour pattern.

Example:

After repeatedly missing sessions, the patient abandons the exercise plan and returns to their previous inactive routine.

The important point is:

**A lapse does not automatically become a relapse.**

The sequence can be understood through five steps:

1. A high-risk situation occurs.
2. The patient uses a coping response, or struggles to find one.
3. Their confidence or self-efficacy may change.
4. A lapse may occur.
5. The patient either recovers and resumes the plan or moves towards a sustained return to the old behaviour.

A lapse can therefore become an opportunity to identify weaknesses in the original plan.

For medication adherence, however, the clinical response must be medication-specific. Missing a dose of one medicine may have different implications from missing a dose of another. Patients should follow the medicine-specific instructions or contact an appropriate healthcare professional rather than automatically taking an extra dose.
      `
    },
    {
      id: 'abstinence-violation-effect',
      heading: '14. Abstinence Violation Effect (AVE)',
      content: `
The Abstinence Violation Effect describes a potentially harmful psychological reaction to a lapse.

The person may interpret one slip as proof that they have completely failed.

For example:

"I missed one dose. I have no discipline. I will never be able to follow this treatment."

This interpretation can produce:

- Guilt.
- Shame.
- Self-criticism.
- Reduced confidence.
- All-or-nothing thinking.
- Reduced willingness to continue the behaviour.

The person may then abandon the entire plan.

This is why the psychological response to a lapse can matter so much.

**Example: Smoking cessation**

A person has stopped smoking for several weeks but smokes one cigarette during a stressful social event.

An unhelpful response:

"I have ruined everything. I am a smoker again, so there is no point trying."

A more constructive response:

"I smoked during a stressful situation. I need to understand what triggered it and plan a different response next time."

The second interpretation separates the specific behaviour from the person's overall identity and ability to change.

**Clinical lesson:** Address self-blame early. Help the patient identify the trigger, restore confidence, and decide on a realistic next step.
      `
    },
    {
      id: 'cognitive-reframing',
      heading: '15. Cognitive Reframing: Turning a Slip into Learning',
      content: `
Cognitive reframing involves examining an unhelpful interpretation and developing a more balanced way of understanding the situation.

Clinicians can introduce this approach before a lapse occurs so that patients are prepared to respond constructively.

Consider the following example:

Situation: A patient misses two planned exercise sessions.

Unhelpful thought:

"I have failed. I cannot maintain any healthy habit."

Reframed thought:

"I missed two sessions because my work schedule changed. I can adjust the timing and restart with a realistic plan."

The reframed thought does not deny what happened. It identifies a specific cause and creates an opportunity for problem-solving.

A practical reframing process:

1. Identify the lapse without judgement.
2. Identify the situation or trigger.
3. Explore the thoughts and emotions associated with it.
4. Identify what could be changed.
5. Develop a realistic coping response.
6. Resume the agreed behaviour when clinically appropriate.

The patient should not be told that every lapse is harmless. Some missed treatments require prompt clinical advice. Reframing is about avoiding unnecessary self-blame while responding appropriately to the medical situation.
      `
    },
    {
      id: 'abcde-rebt',
      heading: '16. Ellis’s ABCDE Framework: Understanding Beliefs',
      content: `
Albert Ellis developed Rational Emotive Behaviour Therapy (REBT), which emphasises the role of beliefs in shaping emotional and behavioural responses.

The ABCDE framework can help a person examine unhelpful beliefs associated with a medical diagnosis.

**Example: A person receives a diabetes diagnosis**

**A — Activating event**

The patient receives a diagnosis of diabetes after an abnormal blood glucose result.

**B — Belief**

The patient thinks:

"My life is completely ruined. I will never enjoy food again."

This is an overly rigid and catastrophic interpretation.

**C — Consequence**

The patient experiences distress, hopelessness, and may avoid discussing treatment or following the recommended plan.

**D — Disputation**

The clinician helps the patient examine the belief using respectful questions:

- "Does having diabetes mean that your life is completely over?"
- "What evidence supports the idea that you can never enjoy food again?"
- "Could there be ways to manage diabetes while still enjoying an appropriate and balanced diet?"
- "What would you say to a friend who had received the same diagnosis?"

**E — Effective new belief**

The patient develops a more balanced interpretation:

"Diabetes will require changes in my routine, but I can learn how to manage it. With appropriate treatment and support, I can continue to enjoy many aspects of life."

**Important distinction**

ABCDE belongs to the REBT tradition. It is not one of the core OARS skills of motivational interviewing.

Both approaches can support behaviour change, but they have different theoretical foundations and methods.

The purpose of ABCDE is not to dismiss genuine distress or pretend that a medical condition is easy to manage. It is to help the person challenge rigid and unhelpful beliefs.
      `
    },
    {
      id: 'habit-formation',
      heading: '17. Building and Maintaining Health Habits',
      content: `
A health behaviour becomes easier to maintain when it is supported by a consistent routine and a suitable environment.

However, there is no universal five-week rule for habit formation.

Research indicates that habit development varies considerably according to the behaviour, individual, environment, and frequency of repetition. Some habits develop relatively quickly, while others take substantially longer.

A practical approach is to connect a new behaviour to an existing routine.

Examples:

- Place a medication reminder alongside an established morning routine.
- Prepare appropriate exercise clothing the previous evening.
- Use a calendar to track scheduled appointments.
- Keep an agreed medication organiser in a safe and suitable location.
- Plan how to manage routine changes during travel.

**Four useful habit-support strategies**

1. Consistency: Practise the behaviour in a repeatable context.
2. Environmental cues: Use reminders and visible prompts where appropriate.
3. Self-monitoring: Track progress without turning the record into a source of shame.
4. Problem-solving: Adjust the routine when real-life barriers appear.

For medication-related habits, the routine must always remain consistent with the prescribed instructions, storage requirements, and any medicine-specific precautions.

**Key point:** A habit is supported by repetition, context, motivation, and practical systems—not by a fixed number of days.
      `
    },
    {
      id: 'clinical-application',
      heading: '18. Applying the Models in Clinical Practice',
      content: `
Consider a patient with hypertension who frequently misses prescribed medication.

Instead of immediately labelling the patient as non-compliant, the clinician explores the situation.

**Step 1: Understand the reason**

Open-ended question:

"Could you tell me what makes it difficult to take your medicine regularly?"

The patient explains that they feel well and sometimes forget the tablet.

**Step 2: Identify readiness**

The patient understands that blood pressure control is important but has not yet committed to a consistent routine.

The clinician explores whether the patient is contemplating change or preparing to act.

**Step 3: Use motivational interviewing**

The clinician reflects:

"You feel well most days, so taking a tablet when you do not notice symptoms can feel unnecessary. At the same time, you want to reduce your future health risks."

**Step 4: Explore personal values**

The patient explains that remaining independent and spending time with family are important goals.

The clinician explores how blood pressure management may support those goals without using guilt or fear.

**Step 5: Develop an action plan**

The patient and clinician agree on a practical reminder system that fits the prescribed schedule.

**Step 6: Review barriers**

The clinician asks what might disrupt the routine and discusses a plan for travel, missed doses, and possible adverse effects.

**Step 7: Respond constructively to setbacks**

If the patient misses a dose, the clinician explores what happened and gives appropriate medicine-specific guidance.

The patient is encouraged to learn from the experience rather than abandon the treatment plan.

This approach combines readiness assessment, motivational interviewing, practical planning, and relapse prevention.
      `
    },
    {
      id: 'clinical-limitations',
      heading: '19. Important Clinical Considerations and Limitations',
      content: `
These psychological frameworks are useful tools, but they should not replace individual clinical assessment.

Keep the following points in mind:

**1. Do not treat stages as fixed labels**

A patient may be ready to change one behaviour but not another. Readiness can also change over time.

**2. Do not assume all non-adherence is psychological**

Medication cost, availability, health literacy, complex regimens, adverse effects, disability, and healthcare access can all contribute.

**3. Do not use motivational interviewing to pressure patients**

Respect autonomy and informed decision-making. A patient may make a decision that differs from the clinician's preference.

**4. Do not assume a lapse is medically harmless**

The consequences of missing a dose depend on the specific medication and the patient's clinical condition.

**5. Do not promise a fixed habit-formation timeline**

There is no universal five-week rule.

**6. Do not use cognitive reframing to invalidate distress**

A serious diagnosis can genuinely be difficult. The goal is to develop a more balanced response, not deny the patient's feelings.

**7. Do not confuse the frameworks**

- TTM describes stages of readiness for behaviour change.
- Motivational interviewing explores ambivalence and strengthens motivation.
- OARS provides practical communication skills.
- Marlatt's model examines relapse risk and coping responses.
- AVE describes a potentially harmful reaction to a lapse.
- ABCDE is a structured REBT approach to examining beliefs.

Using the correct framework for the correct purpose makes clinical conversations more effective.
      `
    }
  ],

  keyPoints: [
    'Treatment adherence is influenced by psychological, practical, social, and healthcare-related factors. It should not automatically be interpreted as a lack of willpower.',
    'The Transtheoretical Model describes five stages: precontemplation, contemplation, preparation, action, and maintenance.',
    'Behaviour change is nonlinear. People may move forward or backward through the stages.',
    'Precontemplation involves no current intention to change, commonly within six months.',
    'Contemplation involves considering change, often with ambivalence about the advantages and disadvantages.',
    'Preparation involves an intention to act soon, commonly within 30 days, and may include preliminary steps.',
    'Action involves observable behaviour change, commonly maintained for less than six months.',
    'Maintenance involves sustaining the new behaviour, commonly beyond six months, while preventing a return to the previous pattern.',
    'The righting reflex is the clinician’s tendency to correct a problem by immediately giving advice or instructions.',
    'Motivational interviewing uses partnership, acceptance, compassion, and evocation (PACE).',
    'OARS stands for open-ended questions, affirmations, reflective listening, and summarising.',
    'Developing discrepancy helps patients explore the relationship between their current behaviour and personal values.',
    'A lapse is a temporary deviation; a relapse is a more sustained return to a previous behaviour pattern.',
    'The Abstinence Violation Effect describes how guilt, self-blame, and all-or-nothing thinking after a lapse can undermine confidence.',
    'Cognitive reframing helps patients view setbacks as specific learning opportunities rather than proof of personal failure.',
    'Ellis’s ABCDE framework belongs to Rational Emotive Behaviour Therapy and helps examine unhelpful beliefs.',
    'Habit formation varies between individuals and behaviours. There is no universal five-week rule.',
    'A missed medication dose requires medicine-specific guidance; patients should not automatically double the next dose.',
    'The best clinical approach combines empathy, shared decision-making, practical planning, and ongoing support.'
  ],

  rapid: [
    {
      question: 'What does TTM stand for?',
      answer: 'Transtheoretical Model.'
    },
    {
      question: 'Who developed the Transtheoretical Model?',
      answer: 'James Prochaska and Carlo DiClemente.'
    },
    {
      question: 'What are the five stages of TTM?',
      answer: 'Precontemplation, contemplation, preparation, action, and maintenance.'
    },
    {
      question: 'What is precontemplation?',
      answer: 'The person has no current intention to change, commonly within the next six months.'
    },
    {
      question: 'What is contemplation?',
      answer: 'The person is considering change but may feel ambivalent.'
    },
    {
      question: 'What is preparation?',
      answer: 'The person intends to act soon and may already be taking preliminary steps.'
    },
    {
      question: 'What is the action stage?',
      answer: 'The person has started making observable behaviour changes.'
    },
    {
      question: 'What is maintenance?',
      answer: 'Sustaining a new behaviour and preventing a return to the previous pattern.'
    },
    {
      question: 'What is the righting reflex?',
      answer: 'The clinician’s natural tendency to immediately correct a problem by giving advice or instructions.'
    },
    {
      question: 'What is motivational interviewing?',
      answer: 'A collaborative communication approach that explores ambivalence and strengthens a person’s own motivation for change.'
    },
    {
      question: 'What does PACE stand for?',
      answer: 'Partnership, Acceptance, Compassion, and Evocation.'
    },
    {
      question: 'What does OARS stand for?',
      answer: 'Open-ended questions, Affirmations, Reflective listening, and Summarising.'
    },
    {
      question: 'What is developing discrepancy?',
      answer: 'Helping a person recognise the difference between their current behaviour and their personal values or goals.'
    },
    {
      question: 'Who developed the influential relapse prevention model discussed in this lesson?',
      answer: 'G. Alan Marlatt and Judith Gordon.'
    },
    {
      question: 'What is a lapse?',
      answer: 'A temporary or isolated deviation from the intended behaviour.'
    },
    {
      question: 'What is a relapse?',
      answer: 'A more sustained return to a previous behaviour pattern.'
    },
    {
      question: 'What is the Abstinence Violation Effect?',
      answer: 'A pattern of guilt, self-blame, and reduced confidence following a lapse that may increase the risk of further abandonment.'
    },
    {
      question: 'What is cognitive reframing?',
      answer: 'Changing an unhelpful interpretation into a more balanced and constructive one.'
    },
    {
      question: 'What does ABCDE stand for?',
      answer: 'Activating event, Belief, Consequence, Disputation, and Effective new belief.'
    },
    {
      question: 'Who developed REBT?',
      answer: 'Albert Ellis.'
    },
    {
      question: 'Does habit formation always take five weeks?',
      answer: 'No. Habit formation varies considerably between individuals and behaviours.'
    },
    {
      question: 'What should a patient do after missing a medication dose?',
      answer: 'Follow the medicine-specific instructions or seek advice from an appropriate healthcare professional.'
    }
  ],

  animation: {
    type: 'transtheoretical-model',
    title: 'The Journey of Health Behaviour Change',
    description:
      'An interactive visual journey showing how a patient moves through the five stages of behaviour change, explores motivation, develops a routine, and responds constructively to setbacks.',
    scenes: [
      {
        id: 'adherence-barrier',
        title: 'The Adherence Barrier',
        description:
          'A patient receives medical advice but feels uncertain about changing their daily routine.',
        visual: 'patient-clinician-conversation'
      },
      {
        id: 'precontemplation',
        title: 'Precontemplation',
        description:
          'The patient does not yet recognise the need for a behaviour change.',
        visual: 'awareness-stage'
      },
      {
        id: 'contemplation',
        title: 'Contemplation',
        description:
          'The patient weighs perceived benefits against concerns and begins exploring ambivalence.',
        visual: 'decisional-balance'
      },
      {
        id: 'preparation',
        title: 'Preparation',
        description:
          'The patient sets a goal, plans a start date, and identifies practical barriers.',
        visual: 'action-planning'
      },
      {
        id: 'action',
        title: 'Action',
        description:
          'The patient begins following the new health behaviour and tracks progress.',
        visual: 'daily-routine'
      },
      {
        id: 'maintenance',
        title: 'Maintenance',
        description:
          'The behaviour becomes part of the patient's routine while coping strategies protect progress.',
        visual: 'habit-maintenance'
      },
      {
        id: 'lapse-relapse',
        title: 'Lapse Versus Relapse',
        description:
          'A temporary slip occurs. The patient can either learn and resume the plan or become discouraged and abandon it.',
        visual: 'lapse-recovery'
      },
      {
        id: 'oars',
        title: 'Motivational Interviewing',
        description:
          'The clinician uses OARS to listen, affirm, reflect, and summarise.',
        visual: 'oars-communication'
      },
      {
        id: 'abcde',
        title: 'ABCDE Framework',
        description:
          'A patient examines an unhelpful belief and develops a more balanced interpretation.',
        visual: 'belief-reframing'
      }
    ]
  },

  quiz: [
    {
      question:
        'A patient with hypertension says, "I feel perfectly fine, so I do not need medication." They have no intention of changing their behaviour. Which TTM stage best describes this situation?',
      options: [
        'Contemplation',
        'Precontemplation',
        'Preparation',
        'Maintenance'
      ],
      answer: 1,
      explanation:
        'Precontemplation describes a person who is not currently intending to change, commonly within the next six months. The patient does not yet recognise a need to change.'
    },
    {
      question:
        'A patient says, "I know I should stop smoking, but I am worried that I will gain weight." Which stage is most likely?',
      options: [
        'Precontemplation',
        'Contemplation',
        'Action',
        'Maintenance'
      ],
      answer: 1,
      explanation:
        'The patient recognises a reason to change but also has concerns about the consequences. This ambivalence is characteristic of contemplation.'
    },
    {
      question:
        'A patient intends to start a smoking cessation programme within the next month and has already arranged a consultation. Which stage is this?',
      options: [
        'Precontemplation',
        'Contemplation',
        'Preparation',
        'Maintenance'
      ],
      answer: 2,
      explanation:
        'Preparation involves an intention to act soon, commonly within 30 days, and may include preliminary steps such as arranging professional support.'
    },
    {
      question:
        'A patient has recently started following an agreed exercise programme and has maintained it for two months. Which TTM stage is most appropriate?',
      options: [
        'Contemplation',
        'Preparation',
        'Action',
        'Maintenance'
      ],
      answer: 2,
      explanation:
        'The action stage involves observable behaviour change. The commonly used TTM timeframe for action is less than six months.'
    },
    {
      question:
        'A clinician immediately lectures a patient about why they must follow treatment without first exploring the patient’s concerns. Which concept does this demonstrate?',
      options: [
        'Reflective listening',
        'Righting reflex',
        'Developing discrepancy',
        'Cognitive reframing'
      ],
      answer: 1,
      explanation:
        'The righting reflex is the tendency to correct a problem immediately through advice, instructions, or persuasion. It can make patients feel unheard or defensive.'
    },
    {
      question:
        'Which of the following is NOT part of the PACE acronym used to describe the spirit of motivational interviewing?',
      options: [
        'Partnership',
        'Acceptance',
        'Compassion',
        'Confrontation'
      ],
      answer: 3,
      explanation:
        'PACE stands for Partnership, Acceptance, Compassion, and Evocation. Confrontation is not one of its elements.'
    },
    {
      question:
        'A clinician asks, "What concerns do you have about taking this medication every day?" Which OARS skill is being used?',
      options: [
        'Open-ended question',
        'Affirmation',
        'Reflective listening',
        'Summarising'
      ],
      answer: 0,
      explanation:
        'This is an open-ended question because it invites the patient to explain their concerns rather than providing a simple yes-or-no answer.'
    },
    {
      question:
        'A patient says, "I want to remain healthy so I can spend time with my grandchildren." The clinician explores how the patient’s current habits relate to this goal. Which MI strategy is being used?',
      options: [
        'Confrontation',
        'Developing discrepancy',
        'Abstinence violation',
        'Stimulus punishment'
      ],
      answer: 1,
      explanation:
        'Developing discrepancy helps patients explore the relationship between their personal values and their current behaviour.'
    },
    {
      question:
        'A patient misses one planned exercise session because of an unexpected work commitment. What is this best described as?',
      options: [
        'Maintenance',
        'A lapse',
        'A complete relapse',
        'Precontemplation'
      ],
      answer: 1,
      explanation:
        'A lapse is a temporary or isolated deviation from the intended behaviour. One missed session does not automatically represent a sustained return to the previous pattern.'
    },
    {
      question:
        'A patient misses one dose and thinks, "I have failed completely. There is no point continuing." Which concept does this best illustrate?',
      options: [
        'Decisional balance',
        'Abstinence Violation Effect',
        'Partnership',
        'Preparation'
      ],
      answer: 1,
      explanation:
        'The Abstinence Violation Effect involves a negative psychological reaction to a lapse, including self-blame and reduced confidence, which may increase the risk of abandoning the behaviour.'
    },
    {
      question:
        'Which response is the best example of cognitive reframing after a lapse?',
      options: [
        '"I have no willpower, so I should stop trying."',
        '"One mistake proves that I cannot change."',
        '"I missed my routine because of travel. I can plan a better reminder system next time."',
        '"I should ignore the problem completely."'
      ],
      answer: 2,
      explanation:
        'Cognitive reframing replaces an unhelpful all-or-nothing interpretation with a balanced explanation and a practical next step.'
    },
    {
      question:
        'In Marlatt’s relapse prevention model, which factor can help interrupt the progression from a high-risk situation to a lapse?',
      options: [
        'Self-blame',
        'A suitable coping response',
        'Avoiding all discussion',
        'Assuming relapse is inevitable'
      ],
      answer: 1,
      explanation:
        'A suitable coping response can help the person manage a high-risk situation and maintain confidence in their ability to continue the behaviour.'
    },
    {
      question:
        'In Ellis’s ABCDE framework, what does the letter B represent?',
      options: [
        'Behaviour',
        'Belief',
        'Benefit',
        'Biological response'
      ],
      answer: 1,
      explanation:
        'B represents Belief. It refers to the person’s interpretation of the activating event.'
    },
    {
      question:
        'A patient receives a diabetes diagnosis and thinks, "My life is completely ruined." The clinician helps the patient examine the evidence and develop a more balanced belief. Which framework is being used?',
      options: [
        'OARS',
        'PACE',
        'ABCDE',
        'Decisional balance'
      ],
      answer: 2,
      explanation:
        'ABCDE is an REBT framework used to examine beliefs and their emotional and behavioural consequences, then develop a more effective belief.'
    },
    {
      question:
        'Which statement about habit formation is most accurate?',
      options: [
        'Every health habit becomes automatic after exactly five weeks.',
        'Habit formation is identical for every patient.',
        'Habit formation varies according to the person, behaviour, and context.',
        'A habit cannot form without professional supervision.'
      ],
      answer: 2,
      explanation:
        'Habit formation varies considerably. Consistent repetition and supportive environmental cues can help, but there is no universal five-week rule.'
    }
  ]
};

export const lessons = [transtheoreticalModelAdherenceLesson];

export const topic = {
  id: 'healthcare_psychology',
  title: 'Healthcare Psychology'
};

export default transtheoreticalModelAdherenceLesson;
