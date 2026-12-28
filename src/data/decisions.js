// Real decisions from the products. `built` is what I did; `why` is the reason
// recorded in each project's notes.
export const decisions = [
  {
    product: "bayad",
    idea: "Let people pay each other inside Bayad.",
    built: false,
    why: "It would be nice, but gateways charge per transaction and I'd need a registered business. So you pay in your own app, upload the proof, and the other person confirms. It's free, and I don't have to hold anyone's money.",
  },
  {
    product: "bantay",
    idea: "Save every alert first before sending it.",
    built: true,
    why: "If the internet drops and the alert is just gone, you'd think nothing happened. So it's saved first and keeps trying, even after a restart.",
  },
  {
    product: "bayad",
    idea: "Use paid AI to read receipts so nobody has to type the items.",
    built: false,
    why: "Nobody wants to pay for AI just to split a bill. But typing receipts really is annoying, so I came back to it later and made one that's free and runs in the browser.",
  },
  {
    product: "kain",
    idea: "Notify the whole group every time a lunch QR is free.",
    built: false,
    why: "It would message whole groups every time someone skips lunch. People would just turn off notifications, and then they'd miss the ones that matter.",
  },
  {
    product: "galaw",
    idea: "Let people end their fast early without making them feel bad.",
    built: true,
    why: "It's a timer. If you're done, you're done.",
  },
  {
    product: "sapi",
    idea: "Take the mouse back as soon as you stop moving it.",
    built: false,
    why: "Imagine you're reading something and the mouse just moves on its own. You can turn this on and set how long it waits, but it's off by default.",
  },
  {
    product: "bayad",
    idea: "Simplify debts, so A pays C directly and skips B.",
    built: false,
    why: "It's fewer transfers, but now A is paying someone they never owed, and nobody knows who should confirm it. I'd rather have one more transfer that everyone understands.",
  },
  {
    product: "desensitizer",
    idea: "Say that the exported document is \"anonymized\".",
    built: false,
    why: "It would sound better, but I can't prove it. It blocks the export if it finds something left behind, and it still tells you to have someone read it.",
  },
];

export const principles = [
  {
    title: "It has to be annoying first",
    detail: "I don't start with a feature. I start with something that wastes time, like a free lunch nobody eats, or a group chat where everyone is asking who owes who.",
    product: "kain",
  },
  {
    title: "What does the person really want to know?",
    detail: "In Bayad it's just two things: how much is mine, and is it paid. If a feature doesn't help with that, it can wait.",
    product: "bayad",
  },
  {
    title: "Some things it just shouldn't do",
    detail: "Sapi will never fight you for the mouse. Once I decided that, a lot of the other decisions became easier.",
    product: "sapi",
  },
  {
    title: "Don't just rely on the screen",
    detail: "If a rule is important, hiding a button isn't enough. In Slotwise the slot itself gets locked, so two cars can't get it even if both people click at the same time.",
    product: "slotwise",
  },
  {
    title: "I say what I haven't checked",
    detail: "I haven't done proper user research on these, so I won't pretend I have numbers. On most product pages I wrote what I still need to check.",
    product: "bantay",
  },
];
