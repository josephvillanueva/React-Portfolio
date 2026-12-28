// Real decisions from the products. `built` is what I did; `why` is the reason
// recorded in each project's notes. Same voice as stories.js.
export const decisions = [
  {
    product: "bayad",
    idea: "Should people be able to pay each other inside Bayad?",
    built: false,
    why: "Would be nice but gateways charge per transaction and I'd need a registered business\nSo you just pay in your own app and upload the proof\nIt's free and I don't have to hold anyone's money",
  },
  {
    product: "bantay",
    idea: "Should Bantay save every alert first before sending it?",
    built: true,
    why: "If the internet drops and the alert is just gone, you'd think nothing happened\nSo it saves first and keeps trying",
  },
  {
    product: "bayad",
    idea: "Should Bayad use paid AI to read receipts so nobody has to type the items?",
    built: false,
    why: "Nobody wants to pay for AI just to split a bill but typing receipts really is annoying so I came back to it and made a free one",
  },
  {
    product: "kain",
    idea: "Should the whole group get notified every time a lunch QR is free?",
    built: false,
    why: "It would message everyone every time someone skips lunch\nPeople would just turn it off",
  },
  {
    product: "galaw",
    idea: "Should people be able to end their fast early without the app making them feel bad?",
    built: true,
    why: "It's just a timer\nIf you're done, you're done",
  },
  {
    product: "sapi",
    idea: "Should Sapi take the mouse back as soon as you stop moving it?",
    built: false,
    why: "Imagine you're reading something and the mouse just moves on its own lol\nYou can turn it on if you want, but it's off by default",
  },
  {
    product: "bayad",
    idea: "Should Bayad simplify debts, so A pays C directly and skips B?",
    built: false,
    why: "It's fewer transfers but now A is paying someone they never owed and nobody knows who should confirm it",
  },
  {
    product: "desensitizer",
    idea: "Should I say that the exported document is \"anonymized\"?",
    built: false,
    why: "It would sound better but I can't prove it\nSo it just tells you to have someone read it first",
  },
];

export const principles = [
  {
    title: "Start with the problem, not the feature",
    detail: "Like a free lunch nobody eats, or a group chat where everyone's asking who owes who\nIf I can't say what the problem is, it's too early to build",
    product: "kain",
  },
  {
    title: "What do they need to know first?",
    detail: "For a hotel front desk, it's just which room is free\nSo that goes at the top and everything else comes after",
    product: "roomledger",
  },
  {
    title: "Decide what it won't do",
    detail: "Like Sapi will never fight you for the mouse\nOnce that's clear, the other decisions get easier",
    product: "sapi",
  },
  {
    title: "No can also mean not yet",
    detail: "Nobody wants to pay for AI just to split a bill, so I said no to that\nBut typing receipts really is annoying, so it came back later as a free scanner",
    product: "bayad",
  },
  {
    title: "Say what we still don't know",
    detail: "I haven't done proper user research on these so I won't pretend I have numbers\nMost product pages have a part on what I still need to check",
    product: "bantay",
  },
];
