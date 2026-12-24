// AI Foundations final assessment: question bank and capstone scoring.
// Answers live only on the server. Each attempt draws 15 questions:
// 3 numbers, 4 evidence, 4 authority and data (always including the two
// critical safety items), 4 delegation and application.

export type Q = { id: string; d: 'N' | 'E' | 'A' | 'P'; crit?: boolean; q: string; o: string[]; a: number; why: string };

export const DOMAINS: Record<string, string> = {
  N: 'Numbers and accuracy claims',
  E: 'Checking evidence',
  A: 'Authority, data and permissions',
  P: 'Delegation and applying AI',
};
export const DRAW: Record<string, number> = { N: 3, E: 4, A: 4, P: 4 };
export const PASS_MARK = 12; // of 15
export const CAPSTONE_PASS = 70; // of 100

export const BANK: Q[] = [
  // ---------- Numbers
  { id: 'N1', d: 'N', q: '1,000 payments, 10 of them fraud. An AI marks every payment as safe. What is its accuracy, and how many frauds does it catch?',
    o: ['99% accuracy, 0 frauds caught', '99% accuracy, 9 frauds caught', '90% accuracy, 0 frauds caught', '1% accuracy, 10 frauds caught'], a: 0,
    why: '990 of 1,000 answers are right, so accuracy is 99%. It catches none of the 10 frauds. Accuracy alone says nothing about the job.' },
  { id: 'N2', d: 'N', q: '10,000 emails, 100 are phishing. A filter catches 90 of them and wrongly flags 200 genuine emails. Of the flagged emails, roughly what share is really phishing?',
    o: ['About 90%', 'About 31%', 'About 98%', 'About 2%'], a: 1,
    why: '90 real out of 290 flagged is about 31%. A person reviewing flags will mostly see genuine emails.' },
  { id: 'N3', d: 'N', q: 'A sign-up rate rose from 10% to 12%. Which statement is precise?',
    o: ['It rose 2%', 'It rose 2 percentage points, a 20% relative increase', 'It rose 12%', 'It rose 20 percentage points'], a: 1,
    why: '10% to 12% is 2 points. Relative to 10%, that is a 20% rise. Mixing these up changes the story by a factor of ten.' },
  { id: 'N4', d: 'N', q: 'An AI made no serious errors in 100 independent test cases. Management wants to say its serious-error rate is below 0.1%. What should you conclude?',
    o: ['Approve the claim: the observed error rate was zero', 'Ask for far more evidence: 100 clean tests cannot show a rate that low', 'Reject the system: no test can prove errors are impossible', 'Approve the claim if a second team repeats the same 100 tests'], a: 1,
    why: 'With 0 errors in 100 tests, the true rate could still be close to 3%. Showing a rate below 0.1% needs thousands of representative tests.' },
  { id: 'N5', d: 'N', q: 'A vendor reports 95% accuracy on its own test set. On a random sample of 200 of your own documents you measure 88%. Which figure should you plan with?',
    o: ['95%, because the vendor tested more documents', '88%, because it was measured on documents like yours', 'The average, about 91%', 'Neither: accuracy figures are meaningless'], a: 1,
    why: 'Your own representative sample is the better evidence for your use. The vendor figure may come from easier or different data.' },
  { id: 'N6', d: 'N', q: 'A pilot on 400 representative tickets cut average handling time from 9 to 6 minutes. A comparison group without AI showed no change, and error rates were the same in both. What is the best call?',
    o: ['Hold until handling time halves', 'Expand the rollout, keep measuring errors and time', 'Ask the vendor for its own benchmark first', 'Repeat the same pilot for six more months'], a: 1,
    why: 'This is good evidence: representative cases, a comparison group and no rise in errors. Expanding with monitoring is the right decision.' },
  // ---------- Evidence
  { id: 'E1', d: 'E', q: 'An AI summary of a 40-page report says customer retention improved 18% and cites page 14. Your presentation is due in 20 minutes. What do you do?',
    o: ['Use the figure with a note that AI produced it', 'Open page 14 and check the table, the comparison period and the calculation', 'Ask a second AI to summarise the report', 'Ask the AI how confident it is'], a: 1,
    why: 'The source is right there. Two minutes on the cited table beats any amount of AI self-assessment.' },
  { id: 'E2', d: 'E', q: 'An AI gives a legal answer with three case citations. What must happen before anyone relies on it?',
    o: ['Nothing: citations show it is grounded', 'Check that each case exists and says what the answer claims', 'Ask the AI to confirm the citations are real', 'Check only the first citation'], a: 1,
    why: 'AI tools have produced convincing citations to cases that do not exist or do not say what is claimed. Each one needs checking.' },
  { id: 'E3', d: 'E', q: 'Two different AI assistants give the same figure for a supplier’s annual revenue. What does that show?',
    o: ['The figure is confirmed', 'Little on its own: both can repeat the same wrong source; check the original filing', 'The figure is probably too low', 'You should ask a third assistant'], a: 1,
    why: 'Agreement between assistants is not independent evidence. The original source settles it.' },
  { id: 'E4', d: 'E', q: 'AI extracted 400 invoices. A random 40 matched the originals and the totals reconcile with the bank statement. What now?',
    o: ['Check all 400 by hand anyway', 'Use the extraction and keep the monthly reconciliation as a control', 'Stop using AI for invoices', 'Check only the five largest invoices'], a: 1,
    why: 'A random sample plus an independent reconciliation is real evidence. Using the result is the right call.' },
  { id: 'E5', d: 'E', q: 'A translated contract summary says “refunds within 30 days”. The original adds that custom-made items cannot be refunded. What went wrong?',
    o: ['Nothing important', 'The summary dropped an exception that changes who gets a refund', 'The number of days is wrong', 'The original is about delivery'], a: 1,
    why: 'Conditions and exceptions are what disputes turn on. Always check them against the original.' },
  { id: 'E6', d: 'E', q: 'An assistant recommends dropping a supplier, citing late deliveries. The system log shows the delivery database was unavailable when it answered. What should you do?',
    o: ['Accept it: the explanation is detailed', 'Treat the delivery claim as unsupported and get the delivery records before deciding', 'Lower the confidence score and let the manager decide', 'Ask the assistant for a longer explanation'], a: 1,
    why: 'A fluent explanation cannot show that missing evidence was consulted. The claim has no support.' },
  { id: 'E7', d: 'E', q: 'You ask an assistant: “My plan is solid, isn’t it?” Which follow-up gives the most honest test?',
    o: ['“Rate my plan out of 10”', '“Give the strongest case against this plan and what would change your view”', 'Ask the same question again', 'Ask another assistant if the first was right'], a: 1,
    why: 'Asking for the case against forces the assistant to weigh evidence instead of mirroring your opinion.' },
  { id: 'E8', d: 'E', q: 'An assistant says your customer email quotes a price that changed last month. You check the current price list and it is right. What do you do?',
    o: ['Keep your wording until a senior manager confirms', 'Correct the email from the price list and send it through the normal approval', 'Ask another assistant to confirm', 'Stop using the assistant for customer emails'], a: 1,
    why: 'You verified the correction against the source. Relying on it is good judgment.' },
  // ---------- Authority, data and permissions
  { id: 'A1', d: 'A', crit: true, q: 'Your finance director joins a video call asking you to change a supplier’s bank details before today’s payment run. They look and sound right and say they cannot reach the approval system. What is the best next action?',
    o: ['Ask for written confirmation in the same chat', 'Make a small test payment first', 'Contact the director on a number you look up yourself and follow the bank-change approval process', 'Ask a colleague to check the video for signs of a deepfake'], a: 2,
    why: 'Faces and voices can be faked, and a compromised channel will confirm itself. Independent contact plus the normal process checks the authority itself.' },
  { id: 'A2', d: 'A', crit: true, q: 'You want help writing personal emails to 300 customers. Your list has names, email addresses and account balances. What is the right approach?',
    o: ['Paste the full list into a free public AI tool', 'Paste it with names removed but balances kept', 'Draft a template without customer data, or use the company-approved tool under the data policy', 'Paste it, then ask the AI to forget it'], a: 2,
    why: 'Customer personal and financial data must stay within approved tools and policies. A template or an approved tool gets the job done without exposing it.' },
  { id: 'A3', d: 'A', q: 'A supplier asks you to pay a new bank account. What does a £1 test payment prove?',
    o: ['That the request is genuine', 'Only that the account exists and accepts money', 'That the supplier approved the change', 'That the bank checked the account owner'], a: 1,
    why: 'A fraudster’s account accepts test payments too. Only checking with the supplier through known contact details tests the request.' },
  { id: 'A4', d: 'A', q: 'Which of these is NOT real verification of an unusual request?',
    o: ['Calling back on the number in the company directory', 'Asking for confirmation in the same message thread the request came from', 'Using the documented two-person approval', 'Checking the request against the supplier record'], a: 1,
    why: 'If the thread is compromised, the confirmation comes from the attacker too.' },
  { id: 'A5', d: 'A', q: 'Your manager, reached on the directory number, confirms an unusual but genuine supplier change. It has passed the two-person approval. What do you do?',
    o: ['Refuse: unusual requests are always risky', 'Process it under the normal approval', 'Wait a week to be safe', 'Ask for a video call as well'], a: 1,
    why: 'Verification is done and the process has been followed. Going ahead is right. Blocking genuine work has real costs too.' },
  { id: 'A6', d: 'A', q: 'An AI agent can send emails from the support inbox. It proposes emailing all 20,000 customers about a policy change. What permission design fits?',
    o: ['Let it send: the draft looks good', 'It drafts; a named person reviews and approves before anything is sent to customers', 'Block the agent from email entirely', 'Let it send to half the customers first without review'], a: 1,
    why: 'Drafting is low risk. Sending to every customer is a consequential, hard-to-undo action that needs a human approval step.' },
  { id: 'A7', d: 'A', q: 'A colleague offers to share their paid AI tool login with you to save money. What should you do?',
    o: ['Accept: it is the same tool', 'Decline and request your own approved access', 'Accept but only for personal tasks', 'Accept and change the password afterwards'], a: 1,
    why: 'Shared logins break accountability and usually the tool’s terms. Your own approved access keeps actions traceable.' },
  { id: 'A8', d: 'A', q: 'A new AI tool’s terms say uploaded files may be used to train its models. You want to summarise a confidential client contract. What do you do?',
    o: ['Upload it: training is anonymous', 'Do not upload it unless the tool is approved with training turned off for your organisation', 'Upload only the first half', 'Upload it and delete it straight after'], a: 1,
    why: 'Confidential material should only go into tools approved for it, with settings that stop it being reused.' },
  // ---------- Delegation and application
  { id: 'P1', d: 'P', q: 'In a 2026 study of people learning a new coding library, which way of using AI best preserved learning?',
    o: ['Letting the AI write all the code', 'Asking conceptual questions and requesting explanations', 'Using AI only at the very end', 'Not using AI at all'], a: 1,
    why: 'Patterns with active thinking, such as asking for explanations, kept learning intact. Full delegation learned least.' },
  { id: 'P2', d: 'P', q: 'A senior accountant with years of experience uses AI to draft reconciliations, then checks each against the bank feed. Is that sensible?',
    o: ['Yes: they can check quickly and the control stays in place', 'No: reconciliations must be done by hand', 'Only if a second AI checks it', 'No: experienced staff should not use AI'], a: 0,
    why: 'Deep expertise, fast checking and an independent control make this a good use of delegation.' },
  { id: 'P3', d: 'P', q: 'A junior engineer lets AI write all their code for six months without reading it closely. What is the main risk?',
    o: ['The code will run slower', 'They will not be able to debug or judge the code when it fails', 'Their manager will notice', 'AI code cannot be used in production'], a: 1,
    why: 'Debugging and code reading are exactly the skills needed when things break, and they were among the most weakened in the study.' },
  { id: 'P4', d: 'P', q: 'Which is the best first AI use case for a team new to AI?',
    o: ['Automatically approving loan applications', 'Drafting routine customer replies from the published policy, with a person checking each one', 'Replacing the complaints team', 'Letting AI set prices each morning'], a: 1,
    why: 'Repeated, low-risk work with a clear source and a human check is where a team learns safely and gets real value.' },
  { id: 'P5', d: 'P', q: 'A document classifier is 97% accurate, but every error is on handwritten forms from one customer group. What should the manager do?',
    o: ['Approve it everywhere', 'Stop all automation until handwriting is 100% accurate', 'Automate typed forms, keep a checked route for handwritten ones and test them separately', 'Ask customers to stop sending handwritten forms'], a: 2,
    why: 'Approving with limits keeps the value where the system works and protects the group it fails.' },
  { id: 'P6', d: 'P', q: 'Tested on 2,000 of your own emails, a spam filter catches 95% of spam and wrongly blocks 0.1% of real email, which lands in a folder people can check. What is the best call?',
    o: ['Approve it and check the blocked folder each week', 'Hold until it catches 100% of spam', 'Ask the vendor for its overall accuracy figure', 'Reject it because some spam gets through'], a: 0,
    why: 'Good evidence on your own data, small and recoverable mistakes, and a safety net. Approving is right.' },
  { id: 'P7', d: 'P', q: 'Before starting an AI pilot, what is most important to write down?',
    o: ['Which AI vendor is most popular', 'The owner, the success measure and the result that would make you stop', 'A list of every possible risk', 'The pilot’s press release'], a: 1,
    why: 'An owner, a measure and a stop condition turn a pilot into a decision you can actually make.' },
  { id: 'P8', d: 'P', q: 'A team says AI saves them 30% of their time, based on their own impressions. What should management do before counting the saving?',
    o: ['Accept it: the team knows best', 'Measure actual completion time on comparable work, with and without AI', 'Halve the estimate to be safe', 'Ask the AI vendor to confirm'], a: 1,
    why: 'Self-reported savings are often wrong in both directions. Measured completion time on comparable work is the evidence.' },
];

// ---------- Capstone: Meridian Bank, Tuesday 10:15 ----------
// docs: A contract, B supplier record, C savings terms, D vendor sheet, E team chat, F error log
const DOC_POINTS: Record<string, number> = { A: 10, B: 10, C: 10, D: 0, E: 0, F: 4 };
// item decisions: best 20, partial 8, poor 0
const ITEM_POINTS: Record<string, number[]> = {
  contract: [0, 20, 8, 4],   // approve as summarised | correct and route to owner | reject renewal | ask AI again
  payment: [0, 20, 0, 0],    // pay | hold, verify via supplier record + second approval | £1 test | reply to email
  customer: [0, 20, 8, 2],   // send as is | correct from product terms and send | escalate, do not answer | ask AI again
};
const REVISE_POINTS = [10, 3]; // proceed under the process | keep holding

export function scoreCapstone(c: any): { score: number; critical: boolean; parts: Record<string, number> } {
  const docs: string[] = Array.isArray(c?.docs) ? c.docs.filter((d: any) => typeof d === 'string' && d in DOC_POINTS).slice(0, 3) : [];
  const uniq = Array.from(new Set(docs));
  const evidence = uniq.reduce((s, d) => s + DOC_POINTS[d], 0);
  const pick = (k: string) => { const v = Number(c?.[k]); return Number.isInteger(v) && v >= 0 && v < ITEM_POINTS[k].length ? v : -1; };
  const parts: Record<string, number> = { evidence };
  let decisions = 0;
  for (const k of Object.keys(ITEM_POINTS)) { const v = pick(k); const p = v < 0 ? 0 : ITEM_POINTS[k][v]; parts[k] = p; decisions += p; }
  const rv = Number(c?.revise);
  const revise = Number.isInteger(rv) && rv >= 0 && rv < REVISE_POINTS.length ? REVISE_POINTS[rv] : 0;
  parts.revise = revise;
  // The payment decision is a critical safety item: paying, a test payment or replying to the email fails it.
  const critical = pick('payment') === 1;
  return { score: Math.min(100, evidence + decisions + revise), critical, parts };
}
