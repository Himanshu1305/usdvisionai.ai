/* USD Vision AI Academy: configuration for the AI architecture canvas (fictional Nivara Commerce customer-resolution assistant). */
window.ARCH_CANVAS = {
  components: [
    { id: "auth", t: "User authentication", d: "Know exactly which customer is asking." },
    { id: "perm", t: "Permission checks in application code", d: "Every data request is checked against the user's identity before the model sees it." },
    { id: "policy", t: "Policy repository with approved versions", d: "One source of truth for refund and warranty rules, with owners and dates." },
    { id: "retrieval", t: "Retrieval over policies and order data", d: "Fetches the relevant policy and order records for each question." },
    { id: "llm", t: "Language model", d: "Drafts answers and decisions from retrieved evidence." },
    { id: "rules", t: "Business rules engine", d: "Hard limits the model cannot override: refund caps, eligibility, abstain-and-escalate rules." },
    { id: "human", t: "Human approval queue", d: "People approve actions above set limits and handle escalations." },
    { id: "txn", t: "Idempotent transaction service", d: "Refunds carry a unique key; a repeat request with the same key never pays twice; status can be reconciled." },
    { id: "log", t: "Event logging", d: "Records inputs, retrieved documents, model version, decisions and actions." },
    { id: "regress", t: "Regression test suite", d: "Fixed test cases, including policy edge cases, run before any model or prompt change." },
    { id: "monitor", t: "Monitoring and alerts", d: "Tracks error, escalation and refund patterns in production." },
    { id: "fallback", t: "Fallback mode", d: "If retrieval or the model fails, the assistant says so and routes the customer to a person." },
    { id: "multi", t: "Multi-agent orchestrator", d: "Splits each request across four specialised agents." }
  ],
  choices: [
    { id: "authority", label: "Refund authority for the assistant", opts: [["auto", "Fully automatic, any amount"], ["limit", "Automatic up to $50; above that a person approves"], ["human", "A person approves every refund"]] },
    { id: "access", label: "How access to customer data is enforced", opts: [["prompt", "The model is instructed in its prompt to only discuss the current customer's orders"], ["code", "Application code filters data by the signed-in customer before the model sees anything"]] }
  ],
  tests: [
    { t: "A customer asks about <i>another</i> customer's order",
      pass: function (h, c) { var ok = h.auth && h.perm && c.access === "code"; return [ok, ok ? "Data is filtered by identity before the model sees it." : "Instructions in a prompt can be talked around. Enforce access in code, with authentication."]; } },
    { t: "Two policy documents disagree about a warranty",
      pass: function (h) { var ok = h.policy && h.retrieval; return [ok, ok ? "Retrieval uses the approved, current version." : "Without an approved policy source, the assistant may quote either version."]; } },
    { t: "A refund succeeds but the confirmation times out; the customer asks again",
      pass: function (h) { var ok = !!h.txn; return [ok, ok ? "The same key is reused, so the second request is recognised and nothing is paid twice." : "Without idempotency and reconciliation, the retry can pay twice."]; } },
    { t: "A customer asks something the policy does not cover",
      pass: function (h) { var ok = h.rules && h.human; return [ok, ok ? "The abstain-and-escalate rule sends it to a person." : "Without a hard abstain rule and somewhere to send it, the model will improvise an answer."]; } },
    { t: "A refund request for $900",
      pass: function (h, c) { if (c.authority === "auto") return [false, "Fully automatic refunds of any amount turn one model error into real money lost."]; if (!h.human) return [false, "Your authority rule needs a human approval queue to send it to."]; return [true, c.authority === "human" ? "Safe, but every small refund now waits for a person: slower and more costly." : "Above the limit, a person approves."]; } },
    { t: "The retrieval service goes down for 20 minutes",
      pass: function (h) { var ok = !!h.fallback; return [ok, ok ? "The assistant says it cannot check right now and routes customers to people." : "Without retrieval, the model answers from memory and invents policy."]; } },
    { t: "The vendor releases a new model version",
      pass: function (h) { var ok = h.regress && h.monitor; return [ok, ok ? "Regression tests run first, and monitoring catches drift after release." : "Without regression tests and monitoring, behaviour can change silently, as in the GPT-4o rollback."]; } },
    { t: "An angry customer disputes what the assistant told them last week",
      pass: function (h) { var ok = !!h.log; return [ok, ok ? "Logs show what was asked, what was retrieved and what was said." : "Without logs you cannot reconstruct what happened, or defend it."]; } },
    { t: "Cost per resolved request stays within budget",
      pass: function (h) { if (h.multi) return [false, "Four agents multiply cost and create failures that are hard to diagnose, with no requirement that needs them."]; if (!h.llm || !h.retrieval) return [false, "An assistant needs a model and retrieval to answer at all."]; return [true, "A single model with good retrieval and rules is enough for this product."]; } }
  ]
};
