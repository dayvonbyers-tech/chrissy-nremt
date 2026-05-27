import React, { useState } from 'react';

// Scoring keys: V=Visual, A=Auditory, R=Read/Write, K=Kinesthetic, X=Anxiety
const questions = [
  // ── Study Habits (1-10) ──
  { id: 1,  section: 'Study Habits',
    text: 'When you sit down to study, you typically:',
    options: [
      { text: 'Draw diagrams, charts, or mind maps of the material',           scores: { V: 3 } },
      { text: 'Read the textbook or written notes quietly',                    scores: { R: 3 } },
      { text: 'Talk through the material out loud or explain it to someone',   scores: { A: 3 } },
      { text: 'Practice skills, use simulations, or act out scenarios',        scores: { K: 3 } },
      { text: 'Jump between topics based on what feels urgent',                scores: { X: 2 } },
    ],
  },
  { id: 2, section: 'Study Habits',
    text: 'How far in advance do you typically start studying for a major exam?',
    options: [
      { text: 'Several weeks — I make a study schedule and follow it',         scores: { R: 2, V: 1 } },
      { text: '1–2 weeks — I review steadily as the date approaches',          scores: { K: 2, A: 1 } },
      { text: 'A few days before — I tend to cram',                            scores: { X: 3 } },
      { text: 'The night before — I study best under pressure',                scores: { X: 3 } },
      { text: 'As soon as new material is introduced — ongoing review',        scores: { R: 3 } },
    ],
  },
  { id: 3, section: 'Study Habits',
    text: 'Your best study sessions happen when:',
    options: [
      { text: 'You are completely alone in a quiet environment',               scores: { R: 2, V: 1 } },
      { text: 'You are in a group discussing and quizzing each other',         scores: { A: 3 } },
      { text: 'You can move around, practice, or have hands-on materials',     scores: { K: 3 } },
      { text: 'You use color-coded notes, highlighters, or visual tools',      scores: { V: 3 } },
      { text: 'It depends — you struggle to find a consistent method',         scores: { X: 2 } },
    ],
  },
  { id: 4, section: 'Study Habits',
    text: 'After studying a topic, how do you know you\'ve learned it?',
    options: [
      { text: 'I can draw it out or visualize the concept clearly',            scores: { V: 3 } },
      { text: 'I can explain it out loud without looking at notes',            scores: { A: 3 } },
      { text: 'I can write a detailed summary from memory',                    scores: { R: 3 } },
      { text: 'I can apply it correctly in a practice scenario or skills lab', scores: { K: 3 } },
      { text: 'Honestly, I\'m never quite sure if I know it well enough',      scores: { X: 3 } },
    ],
  },
  { id: 5, section: 'Study Habits',
    text: 'When reviewing for an exam, you prefer:',
    options: [
      { text: 'Re-reading your notes and highlighting key points',             scores: { R: 3 } },
      { text: 'Watching videos or looking at anatomy/physiology diagrams',     scores: { V: 3 } },
      { text: 'Listening to lectures, podcasts, or recorded material',         scores: { A: 3 } },
      { text: 'Running through scenarios, case studies, or simulations',       scores: { K: 3 } },
      { text: 'Doing practice tests and hoping the right things come up',      scores: { X: 2 } },
    ],
  },
  { id: 6, section: 'Study Habits',
    text: 'How do you handle a topic you find really difficult to understand?',
    options: [
      { text: 'Find a diagram or video that explains it visually',             scores: { V: 3 } },
      { text: 'Ask someone to explain it to me verbally',                      scores: { A: 3 } },
      { text: 'Re-read the material multiple times, taking notes each pass',   scores: { R: 3 } },
      { text: 'Try to apply it in a practical scenario until it clicks',       scores: { K: 3 } },
      { text: 'Get frustrated and move on, hoping it won\'t be on the test',  scores: { X: 3 } },
    ],
  },
  { id: 7, section: 'Study Habits',
    text: 'When learning a new drug or protocol in EMS, you\'re most likely to:',
    options: [
      { text: 'Create a drug card or chart comparing similar medications',     scores: { V: 3 } },
      { text: 'Read the entire protocol document and take notes',              scores: { R: 3 } },
      { text: 'Talk through the indications and contraindications out loud',   scores: { A: 3 } },
      { text: 'Practice giving the drug or running a simulation call using it',scores: { K: 3 } },
      { text: 'Memorize only what\'s asked on the exam and move on',           scores: { X: 2 } },
    ],
  },
  { id: 8, section: 'Study Habits',
    text: 'You just learned about cardiac arrest algorithms. How do you retain it?',
    options: [
      { text: 'Draw the ACLS algorithm as a flowchart and put it on the wall', scores: { V: 3 } },
      { text: 'Record yourself reciting the algorithm and replay it',          scores: { A: 3 } },
      { text: 'Write out the algorithm from memory repeatedly',                scores: { R: 3 } },
      { text: 'Practice coding a simulated patient with a partner',            scores: { K: 3 } },
      { text: 'Skim it and hope it makes sense when needed',                   scores: { X: 2 } },
    ],
  },
  { id: 9, section: 'Study Habits',
    text: 'How do you use flashcards or practice questions?',
    options: [
      { text: 'I add images or color-code cards by category',                  scores: { V: 3 } },
      { text: 'I read questions aloud or quiz myself verbally',                scores: { A: 3 } },
      { text: 'I write out the answer in full before checking',                scores: { R: 3 } },
      { text: 'I use scenario-based questions that reflect real calls',        scores: { K: 3 } },
      { text: 'I use them sporadically — I lose motivation quickly',           scores: { X: 2 } },
    ],
  },
  { id: 10, section: 'Study Habits',
    text: 'How do you organize your study materials?',
    options: [
      { text: 'Color-coded binders, tabs, highlighters, and visual layouts',   scores: { V: 3 } },
      { text: 'Audio recordings, study groups, verbal summaries',              scores: { A: 3 } },
      { text: 'Neatly written notes organized by topic in a notebook',         scores: { R: 3 } },
      { text: 'Skill checklists, case scenarios, and hands-on practice logs',  scores: { K: 3 } },
      { text: 'I don\'t really organize — it\'s scattered and overwhelming',   scores: { X: 3 } },
    ],
  },

  // ── Test-Taking Behavior (11-20) ──
  { id: 11, section: 'Test-Taking Behavior',
    text: 'When you first sit down to take an exam, you feel:',
    options: [
      { text: 'Confident — I prepared and trust my knowledge',                 scores: { K: 1, R: 1 } },
      { text: 'A little nervous but focused once I start reading',             scores: { V: 1, A: 1 } },
      { text: 'Anxious — my heart races and I struggle to focus',              scores: { X: 3 } },
      { text: 'Overwhelmed — there\'s too much to know',                       scores: { X: 3 } },
      { text: 'Neutral — I just work through it systematically',               scores: { R: 2 } },
    ],
  },
  { id: 12, section: 'Test-Taking Behavior',
    text: 'When you read a clinical scenario question, you:',
    options: [
      { text: 'Visualize the scene and patient in your mind',                  scores: { V: 3 } },
      { text: 'Mentally "talk through" the scenario as if you\'re there',      scores: { A: 3 } },
      { text: 'Carefully re-read to identify every clinical detail',           scores: { R: 3 } },
      { text: 'Immediately think about what you would physically do',          scores: { K: 3 } },
      { text: 'Feel rushed and skim quickly, fearing you\'ll run out of time', scores: { X: 3 } },
    ],
  },
  { id: 13, section: 'Test-Taking Behavior',
    text: 'When you encounter a question you don\'t immediately know, you:',
    options: [
      { text: 'Try to picture a diagram or visual that might help',            scores: { V: 3 } },
      { text: 'Think about conversations or lectures where this was discussed',scores: { A: 3 } },
      { text: 'Recall what you wrote in your notes about this topic',          scores: { R: 3 } },
      { text: 'Think about a call or scenario where this applied',             scores: { K: 3 } },
      { text: 'Panic and guess, convinced you failed already',                 scores: { X: 3 } },
    ],
  },
  { id: 14, section: 'Test-Taking Behavior',
    text: 'How do you approach long, complex clinical scenario questions?',
    options: [
      { text: 'Underline or mark key visual findings and vital signs',         scores: { V: 2, R: 1 } },
      { text: 'Read it aloud in your head, speaking as if assessing the patient', scores: { A: 3 } },
      { text: 'Read it completely twice before looking at the answers',        scores: { R: 3 } },
      { text: 'Identify the mechanism and what you\'d physically do first',    scores: { K: 3 } },
      { text: 'Feel overwhelmed by the length and rush through it',            scores: { X: 3 } },
    ],
  },
  { id: 15, section: 'Test-Taking Behavior',
    text: 'How do you handle two answer choices that both seem correct?',
    options: [
      { text: 'Visualize each option happening and pick the most logical one', scores: { V: 3 } },
      { text: 'Say both options out loud and hear which sounds right',         scores: { A: 3 } },
      { text: 'Analyze each word in both choices for specific clinical differences', scores: { R: 3 } },
      { text: 'Think about which action you\'d take first on a real call',     scores: { K: 3 } },
      { text: 'Change my answer multiple times and lose confidence',           scores: { X: 3 } },
    ],
  },
  { id: 16, section: 'Test-Taking Behavior',
    text: 'During a timed exam, how aware are you of the clock?',
    options: [
      { text: 'I track it occasionally but don\'t let it distract me',         scores: { R: 2 } },
      { text: 'I use it as a pacing guide — I know roughly how long each Q takes', scores: { K: 2 } },
      { text: 'I barely think about it — I focus on the question at hand',     scores: { A: 1, V: 1 } },
      { text: 'I check it constantly and it makes me feel behind',             scores: { X: 3 } },
      { text: 'I see the clock and my mind goes blank',                        scores: { X: 3 } },
    ],
  },
  { id: 17, section: 'Test-Taking Behavior',
    text: 'After submitting an exam, you typically:',
    options: [
      { text: 'Feel confident — I trust my preparation',                       scores: { K: 2, R: 1 } },
      { text: 'Review mentally and feel mostly satisfied',                     scores: { V: 1, A: 1 } },
      { text: 'Immediately second-guess several answers',                      scores: { X: 3 } },
      { text: 'Feel completely drained and convinced you failed',              scores: { X: 3 } },
      { text: 'Move on — what\'s done is done',                               scores: { K: 2 } },
    ],
  },
  { id: 18, section: 'Test-Taking Behavior',
    text: 'When you get an exam back with wrong answers, you:',
    options: [
      { text: 'Look at why the correct answer was right using diagrams/charts', scores: { V: 3 } },
      { text: 'Talk through the reasoning with a classmate or instructor',     scores: { A: 3 } },
      { text: 'Write out the correct rationale until you understand it',       scores: { R: 3 } },
      { text: 'Find a scenario or skill to practice the concept in action',    scores: { K: 3 } },
      { text: 'Feel defeated and question whether I\'m cut out for this',      scores: { X: 3 } },
    ],
  },
  { id: 19, section: 'Test-Taking Behavior',
    text: 'How do you typically perform on timed practice tests compared to unstimed study?',
    options: [
      { text: 'About the same — timing doesn\'t affect me much',               scores: { R: 1, K: 1 } },
      { text: 'Slightly better timed — pressure helps me focus',               scores: { K: 2 } },
      { text: 'Slightly worse timed — I need a little more processing time',   scores: { V: 1, R: 1 } },
      { text: 'Much worse timed — I freeze under time pressure',               scores: { X: 3 } },
      { text: 'Completely fall apart — timed tests are my biggest weakness',   scores: { X: 3 } },
    ],
  },
  { id: 20, section: 'Test-Taking Behavior',
    text: 'When you see a question about a topic you barely studied, you:',
    options: [
      { text: 'Use process of elimination confidently and reason it out',      scores: { R: 2, V: 1 } },
      { text: 'Think about any real calls or skills practice involving it',    scores: { K: 3 } },
      { text: 'Try to recall any lecture or discussion where it came up',      scores: { A: 3 } },
      { text: 'Guess quickly and flag it to move on without spiraling',        scores: { K: 1 } },
      { text: 'Shut down — missing one question feels like the whole exam',    scores: { X: 3 } },
    ],
  },

  // ── Learning Style (21-30) ──
  { id: 21, section: 'Learning Style',
    text: 'You are learning about the 12-lead ECG. What helps most?',
    options: [
      { text: 'Looking at actual ECG strips and identifying patterns visually', scores: { V: 3 } },
      { text: 'A lecture or podcast explaining the leads and what they represent', scores: { A: 3 } },
      { text: 'Reading a detailed written guide about each lead\'s anatomy',   scores: { R: 3 } },
      { text: 'Running simulated calls and interpreting strips under pressure', scores: { K: 3 } },
      { text: 'Skipping it and hoping it\'s not heavily tested',               scores: { X: 2 } },
    ],
  },
  { id: 22, section: 'Learning Style',
    text: 'If you had to learn a new intubation technique, you\'d prefer to:',
    options: [
      { text: 'Watch a detailed video of the technique step by step',          scores: { V: 3 } },
      { text: 'Have an instructor verbally walk you through each step',        scores: { A: 3 } },
      { text: 'Read the procedure checklist and follow it line by line',       scores: { R: 3 } },
      { text: 'Get on a manikin and practice until it\'s muscle memory',       scores: { K: 3 } },
      { text: 'Avoid it until absolutely necessary',                           scores: { X: 2 } },
    ],
  },
  { id: 23, section: 'Learning Style',
    text: 'In EMS class, you learn best from:',
    options: [
      { text: 'PowerPoints, diagrams, and visual patient presentations',       scores: { V: 3 } },
      { text: 'Instructor lectures, discussions, and story-based examples',    scores: { A: 3 } },
      { text: 'Textbook readings, written study guides, and detailed handouts',scores: { R: 3 } },
      { text: 'Skills labs, clinical rotations, and ride-alongs',              scores: { K: 3 } },
      { text: 'Nothing feels like it sticks until right before the test',      scores: { X: 2 } },
    ],
  },
  { id: 24, section: 'Learning Style',
    text: 'When trying to remember a protocol (like ACLS), what works best?',
    options: [
      { text: 'A flowchart or algorithm card I can picture in my mind',        scores: { V: 3 } },
      { text: 'Saying the steps out loud or creating a verbal memory trick',   scores: { A: 3 } },
      { text: 'Writing the steps out repeatedly until memorized',              scores: { R: 3 } },
      { text: 'Running through a simulated cardiac arrest from start to finish',scores: { K: 3 } },
      { text: 'Hoping I\'ll remember it in the moment if it comes up',         scores: { X: 2 } },
    ],
  },
  { id: 25, section: 'Learning Style',
    text: 'You\'re preparing for the pharmacology section. Your go-to strategy is:',
    options: [
      { text: 'Color-coded drug cards with visual diagrams of mechanisms',     scores: { V: 3 } },
      { text: 'Verbal repetition — saying dose, route, and indication out loud',scores: { A: 3 } },
      { text: 'Written drug tables comparing all medications systematically',  scores: { R: 3 } },
      { text: 'Administering drugs in simulation calls and clinical rotations',scores: { K: 3 } },
      { text: 'Memorizing a few key drugs and guessing the rest',              scores: { X: 2 } },
    ],
  },
  { id: 26, section: 'Learning Style',
    text: 'When given feedback on a clinical skill, you retain it best if:',
    options: [
      { text: 'The instructor shows you visually what correct looks like',     scores: { V: 3 } },
      { text: 'The instructor verbally explains what you did wrong and why',   scores: { A: 3 } },
      { text: 'You can read written evaluator comments and review your checklist', scores: { R: 3 } },
      { text: 'You immediately repeat the skill with the correction applied',  scores: { K: 3 } },
      { text: 'You feel criticized and struggle to separate feedback from failure', scores: { X: 3 } },
    ],
  },
  { id: 27, section: 'Learning Style',
    text: 'You are asked to explain shock to a new student. You would:',
    options: [
      { text: 'Draw a diagram of compensated vs. decompensated physiology',    scores: { V: 3 } },
      { text: 'Talk through a real case story to illustrate each stage',       scores: { A: 3 } },
      { text: 'Write out the pathophysiology step by step on a whiteboard',    scores: { R: 3 } },
      { text: 'Walk them through a simulated trauma patient assessment',       scores: { K: 3 } },
      { text: 'Struggle to explain it because I\'m not fully confident myself',scores: { X: 2 } },
    ],
  },
  { id: 28, section: 'Learning Style',
    text: 'When learning about a complex medical condition (like DKA), what helps most?',
    options: [
      { text: 'A visual of the metabolic pathway showing glucose/insulin/ketone interplay', scores: { V: 3 } },
      { text: 'A recorded lecture or podcast breaking it down conversationally', scores: { A: 3 } },
      { text: 'A detailed written explanation with pathophysiology and treatment steps', scores: { R: 3 } },
      { text: 'A simulated DKA patient call where I assess, decide, and treat', scores: { K: 3 } },
      { text: 'Reading it once quickly and hoping the basics stick',           scores: { X: 2 } },
    ],
  },
  { id: 29, section: 'Learning Style',
    text: 'Your memory for names and labels (like nerve names, anatomical terms) is best when:',
    options: [
      { text: 'You associate each term with an image or diagram',              scores: { V: 3 } },
      { text: 'You say the term out loud or create a verbal mnemonic',         scores: { A: 3 } },
      { text: 'You write the term and definition multiple times',              scores: { R: 3 } },
      { text: 'You use the term repeatedly in real or simulated patient care', scores: { K: 3 } },
      { text: 'You rarely retain these details — they all blur together',      scores: { X: 2 } },
    ],
  },
  { id: 30, section: 'Learning Style',
    text: 'When studying with others, your role is typically:',
    options: [
      { text: 'The one who draws things out on a whiteboard for the group',    scores: { V: 3 } },
      { text: 'The one who talks through concepts and asks questions out loud', scores: { A: 3 } },
      { text: 'The one who comes prepared with written notes and handouts',    scores: { R: 3 } },
      { text: 'The one who runs practical scenarios and quizzes others',       scores: { K: 3 } },
      { text: 'You avoid group study — others seem more prepared than you',    scores: { X: 3 } },
    ],
  },

  // ── Confidence & Anxiety (31-40) ──
  { id: 31, section: 'Confidence & Anxiety',
    text: 'The day before a major NREMT-style exam, you typically feel:',
    options: [
      { text: 'Confident — I\'ve put in the work and I trust myself',          scores: { K: 2 } },
      { text: 'Prepared but with healthy nerves — normal pre-test tension',    scores: { R: 1, V: 1 } },
      { text: 'Anxious but managing — I use breathing and positive self-talk', scores: { A: 1 } },
      { text: 'Severely anxious — difficulty sleeping, eating, or focusing',   scores: { X: 3 } },
      { text: 'Convinced I\'m going to fail no matter what I do',             scores: { X: 3 } },
    ],
  },
  { id: 32, section: 'Confidence & Anxiety',
    text: 'When you struggle with a topic in class, your reaction is:',
    options: [
      { text: 'Seek out more visual resources until it makes sense',           scores: { V: 2 } },
      { text: 'Ask a classmate or instructor to explain it differently',       scores: { A: 2 } },
      { text: 'Study it more thoroughly with additional reading',              scores: { R: 2 } },
      { text: 'Practice it until it clicks through repetition',                scores: { K: 2 } },
      { text: 'Assume you\'ll never understand it and avoid the topic',        scores: { X: 3 } },
    ],
  },
  { id: 33, section: 'Confidence & Anxiety',
    text: 'Have you ever experienced physical symptoms of anxiety during an exam? (racing heart, shaky hands, sweating)',
    options: [
      { text: 'Never — I stay calm during exams',                             scores: { K: 1 } },
      { text: 'Rarely — only on very high-stakes exams',                      scores: { V: 1, R: 1 } },
      { text: 'Sometimes — it subsides once I get into the exam',             scores: { A: 1 } },
      { text: 'Often — it\'s distracting and affects my performance',         scores: { X: 3 } },
      { text: 'Almost always — test anxiety significantly hurts my scores',   scores: { X: 3 } },
    ],
  },
  { id: 34, section: 'Confidence & Anxiety',
    text: 'If you received a failing score on a practice test, you would:',
    options: [
      { text: 'Analyze which topics I missed and make a visual study plan',   scores: { V: 2 } },
      { text: 'Talk to someone — an instructor, classmate, or study partner', scores: { A: 2 } },
      { text: 'Review every wrong question with written notes on why',        scores: { R: 2 } },
      { text: 'Take another practice test immediately to rebuild confidence', scores: { K: 2 } },
      { text: 'Spiral — feel like I should quit the program',                 scores: { X: 3 } },
    ],
  },
  { id: 35, section: 'Confidence & Anxiety',
    text: 'How do you feel about the NREMT CAT format (questions get harder as you do well)?',
    options: [
      { text: 'It\'s fine — I understand the format and adapt to it',         scores: { R: 2 } },
      { text: 'I prefer it — harder questions mean I\'m doing well',          scores: { K: 2 } },
      { text: 'Neutral — I just answer each question as it comes',            scores: { V: 1, A: 1 } },
      { text: 'It makes me anxious — I can\'t tell how I\'m doing',          scores: { X: 3 } },
      { text: 'It terrifies me — not knowing my standing is paralyzing',     scores: { X: 3 } },
    ],
  },
  { id: 36, section: 'Confidence & Anxiety',
    text: 'How do you rate your overall confidence in your clinical knowledge going into your exam?',
    options: [
      { text: 'High — I know the material thoroughly',                        scores: { K: 2, R: 1 } },
      { text: 'Moderate — I know the core content but some gaps exist',       scores: { V: 1, A: 1 } },
      { text: 'Low — I feel underprepared despite studying',                  scores: { X: 2 } },
      { text: 'Very low — I don\'t think I know enough to pass',             scores: { X: 3 } },
      { text: 'It fluctuates — sometimes confident, sometimes not',           scores: { X: 1, R: 1 } },
    ],
  },
  { id: 37, section: 'Confidence & Anxiety',
    text: 'When a classmate says a test was "easy," you:',
    options: [
      { text: 'Feel reassured — if it was easy for others, I probably did fine', scores: { A: 1, K: 1 } },
      { text: 'Feel neutral — everyone has different strengths',               scores: { R: 1, V: 1 } },
      { text: 'Feel a slight drop in confidence — maybe I missed something',  scores: { X: 2 } },
      { text: 'Feel like I must have failed — others always do better than me',scores: { X: 3 } },
      { text: 'Avoid post-exam conversations entirely',                        scores: { X: 2 } },
    ],
  },
  { id: 38, section: 'Confidence & Anxiety',
    text: 'Which best describes your internal dialogue during a hard exam question?',
    options: [
      { text: '"Let me think this through step by step."',                     scores: { R: 2, V: 1 } },
      { text: '"What would I do if this patient was in front of me right now?"',scores: { K: 3 } },
      { text: '"I\'ve heard this scenario before — what did the instructor say?"', scores: { A: 3 } },
      { text: '"I know I\'ve seen a diagram of this — let me picture it."',   scores: { V: 3 } },
      { text: '"I have no idea. I\'m going to fail. Why did I even sign up for this?"', scores: { X: 3 } },
    ],
  },
  { id: 39, section: 'Confidence & Anxiety',
    text: 'When you think about the NREMT exam date, your dominant feeling is:',
    options: [
      { text: 'Excited — I\'m ready to show what I know',                     scores: { K: 2 } },
      { text: 'Focused — it\'s a checkpoint, and I\'m on track',              scores: { R: 2 } },
      { text: 'Nervous but ready — manageable anxiety',                       scores: { V: 1, A: 1 } },
      { text: 'Dread — I\'ve been putting off scheduling it',                  scores: { X: 3 } },
      { text: 'Panic — I don\'t think I\'ll ever feel ready',                 scores: { X: 3 } },
    ],
  },
  { id: 40, section: 'Confidence & Anxiety',
    text: 'Which of these best describes your relationship with failure?',
    options: [
      { text: 'It\'s feedback — I learn from wrong answers and move forward', scores: { K: 2, R: 1 } },
      { text: 'It\'s uncomfortable but I process it and adjust my study plan',scores: { V: 1, R: 1 } },
      { text: 'It\'s hard but I talk it through and recover',                 scores: { A: 2 } },
      { text: 'It lingers — I ruminate on mistakes for days',                 scores: { X: 3 } },
      { text: 'It feels final — one fail means I\'m not good enough',         scores: { X: 3 } },
    ],
  },

  // ── Environment & Habits (41-50) ──
  { id: 41, section: 'Environment & Habits',
    text: 'Your ideal study environment is:',
    options: [
      { text: 'A clean, organized desk with materials neatly laid out',       scores: { V: 2, R: 1 } },
      { text: 'A coffee shop or place with some background activity',         scores: { A: 2 } },
      { text: 'Anywhere quiet, completely alone, no distractions',            scores: { R: 2 } },
      { text: 'A skills lab, ambulance bay, or hands-on setting',             scores: { K: 3 } },
      { text: 'There\'s no environment where I can truly focus',              scores: { X: 3 } },
    ],
  },
  { id: 42, section: 'Environment & Habits',
    text: 'How long can you typically study before needing a break?',
    options: [
      { text: '90+ minutes — I get into a flow state and lose track of time', scores: { R: 2 } },
      { text: '45–90 minutes — I pace myself with regular short breaks',      scores: { V: 2, K: 1 } },
      { text: '20–45 minutes — I need frequent breaks to retain information', scores: { A: 2 } },
      { text: 'Under 20 minutes — I\'m constantly distracted',               scores: { X: 2 } },
      { text: 'I can\'t even start — paralysis prevents me from sitting down',scores: { X: 3 } },
    ],
  },
  { id: 43, section: 'Environment & Habits',
    text: 'How do you use technology while studying?',
    options: [
      { text: 'Diagrams, YouTube visuals, anatomy apps, and Anki flashcards', scores: { V: 3 } },
      { text: 'Podcasts, recorded lectures, and text-to-speech tools',        scores: { A: 3 } },
      { text: 'Digital notes, e-books, and structured written study guides',  scores: { R: 3 } },
      { text: 'Simulation apps, clinical scenario tools, and skills videos',  scores: { K: 3 } },
      { text: 'Social media, games, and everything except studying',          scores: { X: 2 } },
    ],
  },
  { id: 44, section: 'Environment & Habits',
    text: 'Do you use any specific study technique consistently?',
    options: [
      { text: 'Mind mapping or visual concept linking',                        scores: { V: 3 } },
      { text: 'Feynman Technique — teach it to explain it',                   scores: { A: 3 } },
      { text: 'Spaced repetition and active recall (Anki, practice tests)',   scores: { R: 3 } },
      { text: 'Deliberate practice — hands-on repetition until mastery',      scores: { K: 3 } },
      { text: 'No consistent technique — I wing it each session',             scores: { X: 2 } },
    ],
  },
  { id: 45, section: 'Environment & Habits',
    text: 'How do you feel about EMS clinicals (ride-alongs, hospital rotations)?',
    options: [
      { text: 'I observe and retain a lot by watching others handle patients', scores: { V: 3 } },
      { text: 'I prefer to listen to the crew\'s clinical reasoning and decisions', scores: { A: 3 } },
      { text: 'I write detailed SOAP notes after every patient contact',      scores: { R: 3 } },
      { text: 'It\'s where I learn best — hands-on is my thing',              scores: { K: 3 } },
      { text: 'Clinicals make me anxious — I fear making mistakes in public', scores: { X: 3 } },
    ],
  },
  { id: 46, section: 'Environment & Habits',
    text: 'When a test covers material you never fully understood, you:',
    options: [
      { text: 'Quickly find a visual aid to refresh the concept before starting', scores: { V: 2 } },
      { text: 'Find a classmate to briefly explain it to you',                scores: { A: 2 } },
      { text: 'Re-skim your notes right before the exam',                     scores: { R: 2 } },
      { text: 'Accept the gap and focus energy on the areas you know well',   scores: { K: 2 } },
      { text: 'Catastrophize — assume the whole exam will be about that topic',scores: { X: 3 } },
    ],
  },
  { id: 47, section: 'Environment & Habits',
    text: 'Your sleep habits before a big test are:',
    options: [
      { text: 'Consistent — I protect my sleep and feel rested',              scores: { R: 2, K: 1 } },
      { text: 'Mostly good — I sleep but might stay up a bit late reviewing', scores: { V: 1, A: 1 } },
      { text: 'Poor — I stay up late cramming the night before',              scores: { X: 2 } },
      { text: 'Very poor — anxiety keeps me awake regardless',                scores: { X: 3 } },
      { text: 'Non-existent — I pull all-nighters regularly',                 scores: { X: 3 } },
    ],
  },
  { id: 48, section: 'Environment & Habits',
    text: 'How do you handle a subject that is genuinely boring to you but critical for the exam?',
    options: [
      { text: 'Make visual summaries that make it more engaging',             scores: { V: 3 } },
      { text: 'Find a podcast or audio resource that makes it more interesting',scores: { A: 3 } },
      { text: 'Create a detailed written breakdown and push through it',      scores: { R: 3 } },
      { text: 'Find a real-world scenario or case that makes it relevant',    scores: { K: 3 } },
      { text: 'Skip it and hope it\'s not heavily weighted',                  scores: { X: 2 } },
    ],
  },
  { id: 49, section: 'Environment & Habits',
    text: 'What\'s your biggest obstacle to consistent studying?',
    options: [
      { text: 'Lack of good visual resources or organized materials',         scores: { V: 2 } },
      { text: 'Studying alone — I lose focus without discussion',             scores: { A: 2 } },
      { text: 'Difficulty turning passive reading into retained knowledge',   scores: { R: 1, K: 1 } },
      { text: 'Not enough hands-on practice opportunities',                   scores: { K: 2 } },
      { text: 'My own anxiety, self-doubt, and fear of failure',              scores: { X: 3 } },
    ],
  },
  { id: 50, section: 'Environment & Habits',
    text: 'Which of the following sounds most like you?',
    options: [
      { text: '"I need to see it to believe it — show me a diagram."',        scores: { V: 3 } },
      { text: '"Explain it to me out loud — I learn by hearing."',            scores: { A: 3 } },
      { text: '"Let me read it and take notes — then I\'ll get it."',         scores: { R: 3 } },
      { text: '"Let me try it myself — I learn by doing, not watching."',     scores: { K: 3 } },
      { text: '"I never feel like I learn it well enough, no matter what I do."', scores: { X: 3 } },
    ],
  },
];

const PROFILES = {
  V: {
    type: 'Visual Strategist',
    icon: '👁️',
    shortLabel: 'Visual',
    color: '#7c3aed',
    summary: 'You learn and retain information best through visual input — diagrams, charts, color-coded notes, and spatial organization. On exams, you mentally picture scenarios and recall information as images.',
    strengths: [
      'Strong recall of diagram-based content (ECG patterns, anatomy, algorithms)',
      'Ability to "see" a clinical scenario play out in your mind',
      'Naturally organizes information spatially',
      'Excels at recognizing patterns in complex presentations',
    ],
    watchOuts: [
      'Long blocks of plain text may feel overwhelming without visual structure',
      'Can over-rely on memorized images without understanding underlying concepts',
      'May struggle when exam questions are purely text-heavy with no visual triggers',
    ],
    studyTips: [
      'Use color-coded notes — assign colors to topic categories (Airway = blue, Cardiac = red)',
      'Draw every algorithm you study (ACLS, START Triage, BLS). Post them on your wall.',
      'Create mind maps connecting related concepts — link shock → compensation → decompensation visually',
      'Use Anki flashcards with images — add diagrams to your cards, not just text',
      'Watch anatomy and physiology animation videos before reading about a topic',
      'Organize your study guide with headers, boxes, tables, and visual hierarchy',
      'For drugs, create a visual drug matrix: medication vs. indication vs. dose vs. contraindication',
    ],
    testTips: [
      'Sketch a quick diagram in the exam margins when you encounter complex scenarios',
      'Mentally visualize the patient in the scenario — picture the scene, the vitals, the findings',
      'For algorithms (VF, PEA, anaphylaxis), see if you can recall your drawn flowchart',
      'Use spatial recall: "this was in the top-left box of my color-coded chart"',
    ],
    resources: ['Anki with image-based decks', 'YouTube anatomy animations', 'VisualDx', 'Mind mapping apps (XMind, Miro)', 'Draw! Don\'t just read.'],
  },
  A: {
    type: 'Verbal Processor',
    icon: '🎙️',
    shortLabel: 'Auditory',
    color: '#0284c7',
    summary: 'You process and retain information most effectively through hearing and speaking. Teaching others, talking through scenarios, and listening to explanations are your strongest learning channels.',
    strengths: [
      'Excels in group study — discussion solidifies your understanding',
      'Strong verbal reasoning during exams — can "talk through" answer choices',
      'Clinical scenarios come alive when narrated aloud',
      'Remembers key points from lectures and verbal explanations effectively',
    ],
    watchOuts: [
      'Silent, isolated study sessions can feel unproductive',
      'Risk of understanding concepts verbally without being able to apply them',
      'Can be distracted by auditory stimuli during exams (background noise)',
    ],
    studyTips: [
      'Use the Feynman Technique: explain every topic out loud as if teaching a new student',
      'Record your voice summarizing a topic, then play it back during commutes or exercise',
      'Find a study partner and alternate teaching each other topics',
      'Listen to EMS-focused podcasts (EMS One, ACLS Medical Training YouTube, EMS Paramedic Podcasts)',
      'Create verbal mnemonics and say them out loud repeatedly (SLUDGE, AEIOU-TIPS, H\'s and T\'s)',
      'Read clinical scenarios out loud and narrate your thought process',
      'Join or create a study group — active discussion is your highest-yield activity',
    ],
    testTips: [
      'Silently "narrate" the scenario in your head as if calling the hospital',
      'When stuck on an answer, internally talk through each choice: "A says X, which means…"',
      'Use your verbal mnemonics — say them in your head to trigger recall',
      'If allowed, quietly mouth the question as you read it to activate auditory processing',
    ],
    resources: ['EMS-focused podcasts', 'Study group formation', 'Recording summaries', 'Verbal mnemonic drills', 'YouTube lecture series'],
  },
  R: {
    type: 'Analytical Reader',
    icon: '📖',
    shortLabel: 'Read/Write',
    color: '#16a34a',
    summary: 'You learn best through reading and writing. Detailed written notes, organized outlines, and repeated written summaries are your strongest study tools. You process information systematically and thoroughly.',
    strengths: [
      'Naturally thorough — unlikely to miss important details',
      'Strong ability to analyze written questions carefully',
      'Excels at systematic, organized approaches to complex material',
      'Process of elimination is a natural strength',
    ],
    watchOuts: [
      'Risk of passive reading without active retention (re-reading ≠ learning)',
      'Can spend too long on a single question analyzing every word',
      'May over-study low-yield details while under-practicing application',
    ],
    studyTips: [
      'Active recall over passive re-reading: read a section, close the book, write everything you remember',
      'Use spaced repetition — review material after 1 day, 3 days, 1 week, 2 weeks',
      'Write concise one-page summaries for each topic — only the most critical points',
      'Create written practice questions for yourself and answer them the next day',
      'Use the Cornell note-taking method: notes, questions, and summary section',
      'Write out drug cards by hand — the act of writing encodes the information',
      'For algorithms, write them out as numbered step-by-step procedures',
    ],
    testTips: [
      'Read every word of the question stem carefully — answers often hinge on one word',
      'Write out key clinical findings in the margin before looking at answers',
      'Use process of elimination systematically: cross out wrong answers first',
      'Resist the urge to over-analyze — your first instinct after careful reading is usually correct',
    ],
    resources: ['Spaced repetition apps (Anki)', 'Brady/AAOS EMS textbooks', 'Cornell note system', 'Written practice tests', 'Active recall journals'],
  },
  K: {
    type: 'Hands-On Learner',
    icon: '🤝',
    shortLabel: 'Kinesthetic',
    color: '#d97706',
    summary: 'You learn by doing. Simulation, clinical practice, and scenario-based application are your highest-yield study activities. Abstract concepts become clear once you\'ve applied them in a real or simulated context.',
    strengths: [
      'Thrives in clinical settings — skills become second nature through repetition',
      'Excellent ability to make decisions under pressure',
      'Strong spatial and procedural memory',
      'Clinical scenarios on the NREMT feel familiar because you\'ve lived them',
    ],
    watchOuts: [
      'Pure reading/text studying may feel ineffective or boring',
      'Risk of under-studying the cognitive/knowledge content that supports skills',
      'Can mistake task completion (doing the skill) for knowledge mastery',
    ],
    studyTips: [
      'Frame every topic as a scenario: "If this patient walked in, what would I do?"',
      'Use this app\'s Study Mode — the key clue callouts connect knowledge to action',
      'Run simulated patient calls with a partner for every major topic you study',
      'After each clinical rotation, write a brief debrief: what you saw, what you did, what you\'d do differently',
      'Practice every skill until it\'s fully automatic before the exam (BVM, IV, intubation)',
      'Use case-based apps and scenario banks — prioritize application over memorization',
      'Create your own practice scenarios based on questions you got wrong',
    ],
    testTips: [
      'For each question, ask: "What would I physically do first if this patient was in front of me?"',
      'Scene safety and primary survey first — NREMT always tests assessment before intervention',
      'Trust your clinical instincts built from practice — your first action-based response is often correct',
      'Convert abstract choices to practical actions in your mind before selecting',
    ],
    resources: ['Simulation labs and mannequins', 'Ride-alongs and clinicals', 'Scenario-based apps', 'Skills checklists', 'Case study debriefs'],
  },
  X: {
    type: 'High-Stakes Performer',
    icon: '💪',
    shortLabel: 'Anxiety',
    color: '#dc2626',
    summary: 'You have significant test anxiety that affects your performance — not your intelligence or knowledge. You likely know more than your scores reflect. The good news: test anxiety is one of the most treatable obstacles in EMS education with the right strategies.',
    strengths: [
      'Often deeply motivated — anxiety comes from caring about outcomes',
      'Thorough studier when anxiety doesn\'t cause avoidance',
      'High attention to detail once in a calm state',
      'Strong emotional investment in patient care drives long-term excellence',
    ],
    watchOuts: [
      'Cramming and avoidance behaviors create last-minute anxiety spirals',
      'Negative self-talk becomes a self-fulfilling prophecy on exam day',
      'Physical anxiety symptoms (racing heart, blank mind) can derail performance',
      'Comparing yourself to others increases anxiety without improving performance',
    ],
    studyTips: [
      'Consistency over cramming: 30 minutes daily beats 5 hours the night before — every time',
      'Track your progress — seeing improvement over time directly reduces anxiety',
      'Practice with timed tests regularly so the format feels familiar, not threatening',
      'Challenge negative thoughts: "I don\'t know this" → "I haven\'t mastered this yet"',
      'After each study session, write down 3 things you learned — build evidence of competence',
      'Avoid post-exam discussions — they fuel anxiety without changing outcomes',
      'Set a hard study cutoff the night before the exam — sleep is more valuable than cramming',
    ],
    testTips: [
      'Box breathing before and during the exam: inhale 4 sec, hold 4 sec, exhale 4 sec, hold 4 sec',
      'Remind yourself: "Anxiety = caring. I care because I\'m going to be a good provider."',
      'Answer the question for your patient, not for the test — clinical thinking disengages anxiety',
      'Skip and return to difficult questions — don\'t let one question derail the whole exam',
      'Your first answer is usually right — changing answers due to doubt lowers scores on average',
      'You do not need to feel ready to perform well. Preparation is in the past. Trust it.',
    ],
    resources: ['Headspace/Calm for daily mindfulness', 'Box breathing practice', 'Cognitive behavioral journaling', 'Test anxiety workbooks', 'Consistent daily practice over cramming'],
  },
};

export default function Assessment({ onComplete, setView }) {
  const [current, setCurrent]   = useState(0);
  const [answers, setAnswers]   = useState({});
  const [showResult, setShowResult] = useState(false);
  const [result, setResult]     = useState(null);
  const [sectionStart, setSectionStart] = useState(true);

  const q = questions[current];
  const sections = [...new Set(questions.map(q => q.section))];
  const currentSection = q?.section;
  const prevSection = current > 0 ? questions[current - 1].section : null;
  const isNewSection = currentSection !== prevSection;
  const progress = Math.round(((current) / questions.length) * 100);

  const handleAnswer = (optionIndex) => {
    const newAnswers = { ...answers, [q.id]: optionIndex };
    setAnswers(newAnswers);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (allAnswers) => {
    const totals = { V: 0, A: 0, R: 0, K: 0, X: 0 };
    questions.forEach(q => {
      const answerIdx = allAnswers[q.id];
      if (answerIdx !== undefined) {
        const option = q.options[answerIdx];
        Object.entries(option.scores).forEach(([key, val]) => {
          totals[key] = (totals[key] || 0) + val;
        });
      }
    });

    // If X score is high enough, it dominates
    const xThreshold = 45;
    let dominantKey;
    if (totals.X >= xThreshold) {
      dominantKey = 'X';
    } else {
      const nonX = { V: totals.V, A: totals.A, R: totals.R, K: totals.K };
      dominantKey = Object.entries(nonX).sort((a, b) => b[1] - a[1])[0][0];
    }

    const profile = { ...PROFILES[dominantKey], scores: totals, dominantKey };
    setResult(profile);
    setShowResult(true);
    onComplete(profile);
  };

  const handleBack = () => {
    if (current > 0) setCurrent(current - 1);
  };

  if (showResult && result) {
    return (
      <div className="assessment-result">
        <div className="result-hero" style={{ borderColor: result.color }}>
          <span className="result-icon">{result.icon}</span>
          <h1 className="result-type" style={{ color: result.color }}>{result.type}</h1>
          <p className="result-summary">{result.summary}</p>
        </div>

        <div className="result-scores">
          {[['V','Visual'],['A','Auditory'],['R','Read/Write'],['K','Kinesthetic'],['X','Anxiety']].map(([key, label]) => (
            <div key={key} className="score-bar-row">
              <span className="score-label">{label}</span>
              <div className="score-bar-track">
                <div
                  className="score-bar-fill"
                  style={{ width: `${Math.min(100, Math.round((result.scores[key] / 150) * 100))}%`, backgroundColor: result.color }}
                />
              </div>
              <span className="score-val">{result.scores[key]}</span>
            </div>
          ))}
        </div>

        <div className="result-sections">
          <div className="result-block">
            <h3>Your Strengths</h3>
            <ul>{result.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="result-block">
            <h3>Watch Out For</h3>
            <ul>{result.watchOuts.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="result-block full-width">
            <h3>Study Tips For Your Profile</h3>
            <ul>{result.studyTips.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="result-block full-width">
            <h3>Test-Day Strategies</h3>
            <ul>{result.testTips.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        </div>

        <div className="result-actions">
          <button className="result-guide-btn" onClick={() => setView('guide')}>
            View Full Study Guide →
          </button>
          <button className="result-study-btn" onClick={() => setView('landing')}>
            Choose Your Tier →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment-container">
      <div className="assessment-header">
        <h1>Learning Style Assessment</h1>
        <p>50 questions · Understand how you learn and test · Get a personalized study plan</p>
        <div className="assess-progress-bar">
          <div className="assess-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="assess-progress-text">{current} of {questions.length} questions</div>
      </div>

      {isNewSection && current > 0 && (
        <div className="section-banner">Section: {currentSection}</div>
      )}
      {current === 0 && (
        <div className="section-banner">Section: {currentSection}</div>
      )}

      <div className="assessment-question-card">
        <div className="assess-q-num">Question {current + 1}</div>
        <h2 className="assess-q-text">{q.text}</h2>
        <div className="assess-options">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              className={`assess-option ${answers[q.id] === idx ? 'selected' : ''}`}
              onClick={() => handleAnswer(idx)}
            >
              <span className="assess-opt-letter">{String.fromCharCode(65 + idx)}</span>
              <span className="assess-opt-text">{opt.text}</span>
            </button>
          ))}
        </div>
        {current > 0 && (
          <button className="assess-back-btn" onClick={handleBack}>← Back</button>
        )}
      </div>
    </div>
  );
}
