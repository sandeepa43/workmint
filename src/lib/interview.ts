export const interviewTracks = [
  { id: "behavioral", label: "Behavioral" },
  { id: "software", label: "Software" },
  { id: "product", label: "Product and design" },
  { id: "freelance", label: "Freelance clients" },
  { id: "negotiation", label: "Salary negotiation" },
] as const;

export type InterviewTrack = (typeof interviewTracks)[number]["id"];

export type InterviewQuestion = {
  id: string;
  track: InterviewTrack;
  prompt: string;
  why: string;
  cues: string[];
};

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: "b1",
    track: "behavioral",
    prompt: "Tell me about a time you disagreed with someone and still shipped the work.",
    why: "They want to know if you can hold a point of view without making the team the cost.",
    cues: ["What was the decision?", "What did you say, specifically?", "What did you change after hearing them?", "What shipped?"],
  },
  {
    id: "b2",
    track: "behavioral",
    prompt: "Describe a project that slipped. What did you do in the week you noticed?",
    why: "Slippage is common. The useful part is how early you named it and what you cut.",
    cues: ["When did you know?", "Who did you tell?", "What did you drop?", "What was the result?"],
  },
  {
    id: "b3",
    track: "behavioral",
    prompt: "Tell me about feedback that changed how you work.",
    why: "This is a humility question. Pick feedback you actually adopted, not a humblebrag.",
    cues: ["Who gave it?", "What were you doing before?", "What do you do now?", "How do you know it helped?"],
  },
  {
    id: "b4",
    track: "behavioral",
    prompt: "Describe a time you had to learn something quickly because the team needed it.",
    why: "They are checking how you learn in public, not whether you already knew everything.",
    cues: ["What was the gap?", "How did you learn it?", "What did you refuse to fake?", "What did the team get?"],
  },
  {
    id: "b5",
    track: "behavioral",
    prompt: "Tell me about a piece of work you are proud of, and the part that was yours.",
    why: "Interviewers are listening for your contribution inside a team story.",
    cues: ["What was the outcome in numbers or user effect?", "What did you personally do?", "Who else was essential?", "What would you redo?"],
  },
  {
    id: "b6",
    track: "behavioral",
    prompt: "Describe a time you made something simpler for a customer or a colleague.",
    why: "Taste shows up as removal. They want a before and after.",
    cues: ["What was painful?", "What did you remove or reorder?", "How did you know it was better?"],
  },
  {
    id: "s1",
    track: "software",
    prompt: "Walk me through a bug that only showed up in production.",
    why: "They want your debugging path, not a list of tools.",
    cues: ["What did users see?", "How did you reproduce it?", "What was the cause?", "What did you change so it would not return?"],
  },
  {
    id: "s2",
    track: "software",
    prompt: "How have you kept a user interface fast on a modest phone?",
    why: "Performance answers that start with a measurement are more credible than answers that start with a library.",
    cues: ["What did you measure?", "What was the bottleneck?", "What did you ship?", "What was the number after?"],
  },
  {
    id: "s3",
    track: "software",
    prompt: "Tell me about a technical decision you would make differently now.",
    why: "They are looking for judgment, not self-attack.",
    cues: ["What did you choose?", "What information were you missing?", "What would you choose today?", "What did it cost?"],
  },
  {
    id: "s4",
    track: "software",
    prompt: "How do you review someone else's code?",
    why: "This reveals whether you protect the reader of the code or only hunt for mistakes.",
    cues: ["What do you look at first?", "How do you phrase a comment?", "When do you block a change?"],
  },
  {
    id: "s5",
    track: "software",
    prompt: "Describe how you have made a product more accessible.",
    why: "A specific fix beats a claim that you care about accessibility.",
    cues: ["Who was blocked?", "What did you change?", "How did you test it?"],
  },
  {
    id: "s6",
    track: "software",
    prompt: "Tell me about an API or data model you had to live with, and how the interface hid it.",
    why: "Most jobs are integration. They want to see you design the edge.",
    cues: ["What was awkward?", "What did the UI promise instead?", "What broke later?"],
  },
  {
    id: "p1",
    track: "product",
    prompt: "Tell me about a feature you argued should not be built.",
    why: "Product sense is often the no.",
    cues: ["Who wanted it?", "What evidence did you use?", "What happened?"],
  },
  {
    id: "p2",
    track: "product",
    prompt: "How did you decide what to do first when everything felt urgent?",
    why: "They want a sorting rule you can repeat, not a story about heroics.",
    cues: ["What was the constraint?", "Who felt the pain?", "What did you postpone on purpose?"],
  },
  {
    id: "p3",
    track: "product",
    prompt: "Walk me through a design you changed after watching someone use it.",
    why: "Secondhand opinions are weaker than a session you can describe.",
    cues: ["Who was the person?", "Where did they stall?", "What did you change the same week?"],
  },
  {
    id: "p4",
    track: "product",
    prompt: "Describe a tradeoff between a clean design and a deadline.",
    why: "They are checking whether you can ship an honest version one.",
    cues: ["What did you cut?", "What did you refuse to cut?", "What did users still get?"],
  },
  {
    id: "f1",
    track: "freelance",
    prompt: "How do you scope a project when the client describes a feeling, not a deliverable?",
    why: "Clients hire clarity. Show how you turn a wish into a bounded piece of work.",
    cues: ["What questions do you ask?", "What do you put in writing?", "What is out of scope?"],
  },
  {
    id: "f2",
    track: "freelance",
    prompt: "Tell me about a time the work grew and you had to talk about money.",
    why: "They want to see that you can renegotiate without disappearing or absorbing the cost silently.",
    cues: ["What changed?", "When did you raise it?", "What were the options you offered?"],
  },
  {
    id: "f3",
    track: "freelance",
    prompt: "How do you handle a client who goes quiet halfway through?",
    why: "The answer should include a written trail and a decision about when you stop.",
    cues: ["How many times do you follow up?", "What do you say?", "When do you invoice for work done?"],
  },
  {
    id: "f4",
    track: "freelance",
    prompt: "What do you send before you start, so the project does not depend on memory?",
    why: "A proposal, a deposit, and a definition of done are the whole business.",
    cues: ["What is in the document?", "When do you get paid?", "Who approves the work?"],
  },
  {
    id: "n1",
    track: "negotiation",
    prompt: "They offered a number. What do you say before you say a different number?",
    why: "The first move is to understand the offer: base, variable, bonus month, and what is guaranteed.",
    cues: ["Ask what is fixed versus variable.", "Ask the level and the band if they have one.", "Thank them without accepting."],
  },
  {
    id: "n2",
    track: "negotiation",
    prompt: "How do you ask for more without inventing a competing offer you do not have?",
    why: "A fake competing offer is a common way this conversation goes wrong.",
    cues: ["Use the scope of the role.", "Use your current compensation only if you want to.", "Name a range you would accept."],
  },
  {
    id: "n3",
    track: "negotiation",
    prompt: "The recruiter says the band is fixed. What else can move?",
    why: "Joining bonus, start date, review timing, equipment, and leave sometimes move when base does not.",
    cues: ["Ask what has moved for other people.", "Pick one or two items, not a shopping list.", "Get the final offer in writing."],
  },
  {
    id: "n4",
    track: "negotiation",
    prompt: "How do you compare two offers when one has a higher CTC and a lower in-hand salary?",
    why: "CTC can hide employer PF, variable pay, and benefits you cannot spend.",
    cues: ["Compare monthly in-hand.", "Separate guaranteed pay from a bonus that depends on a rating.", "Price the commute, the hours, and the work itself."],
  },
];

export const notesFor = (question: InterviewQuestion) =>
  ["Situation", "Task", "Action", "Result", "", ...question.cues.map((cue) => `• ${cue}`)].join("\n");
