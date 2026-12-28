// What each product page says, in Joseph's own words: plain, reason first.
// Only facts from the products themselves. No made-up research or results.
export const stories = {
  bayad: {
    line: "For when the bill comes and nobody wants to do the math.",
    problem: "Splitting a bill sounds easy until someone didn't drink, someone has a discount, there's a service charge, and two people already paid. Then it all lives in a group chat and nobody knows who still owes who.",
    bet: "Bayad splits it by what each person actually ordered, then keeps track of who has paid. So you only need to check two things: how much is mine, and is it settled.",
    decisions: [
      ["Bayad never holds your money", "Payment gateways charge per transaction and I'd need a registered business. So you just pay in GCash or your bank like you normally do, then upload the proof."],
      ["It's only paid when the other person says so", "Anyone can tap \"paid\". The one who received the money has to confirm it, so there's no arguing after."],
      ["I didn't add simplify debts", "It means fewer transfers, but then you're paying someone you never owed, and it gets confusing who should confirm. I'd rather everyone can follow it."],
    ],
    path: ["Add the spend", "Put in who had what", "Everyone sees their share", "Pay and upload proof", "They confirm, done"],
    next: "I want to see if someone opening Bayad for the first time can check a complicated bill and settle it without asking the person who added it.",
  },
  desensitizer: {
    line: "Takes the names out of a document before you give it to an AI.",
    problem: "People want to use AI on work documents, but those have names, companies and contact details in them. If you just delete everything, the AI has nothing useful left to read.",
    bet: "So it finds the sensitive parts, swaps them with tokens, and leaves the rest alone. It all runs on your own computer, and you can put the real names back after.",
    decisions: [
      ["You have the last say", "The app only suggests. For each one you pick Replace, Keep or Review, because it can be wrong."],
      ["It blocks the export if it's not sure", "If a check didn't finish or it still sees something left behind, you can't export yet. It tells you what to fix."],
      ["I don't call it anonymous", "It would sound better, but I can't prove that. Someone still has to read the result before sharing it."],
    ],
    path: ["Open a project", "Let it scan on your computer", "Replace, keep or review", "Check the protected copy", "Put the names back later"],
    next: "I still need to test it on documents it hasn't seen, to know how many names it misses and how many it flags by mistake.",
  },
  bantay: {
    line: "Watches one number on a web page so you don't have to keep refreshing it.",
    problem: "Sometimes you're just waiting for one thing on a page, like a price or a stock count. The site has no alerts, so you keep going back to check.",
    bet: "Right-click the number, say when you want to know, and Bantay messages you when it happens. You can close the page and forget about it.",
    decisions: [
      ["One alert, not twenty", "If a price goes past your limit and keeps moving, that's still one event. If it messaged you every time, you'd just mute it."],
      ["It saves the alert before sending", "If your internet drops, it keeps trying, even after a restart. An alert you never got is worse than having none, because you were counting on it."],
      ["It stays on your computer", "The pages aren't uploaded anywhere. Only the alert goes out, to whichever app you picked."],
    ],
    path: ["Right-click what you want to watch", "Say when to alert you", "Check how the message looks", "Leave it running", "Get the message"],
    next: "I want to know if a new user can set one up without help, and how often it still finds the number after a site changes its design.",
  },
  sapi: {
    line: "Does the repetitive clicking for you, and stops when you touch the mouse.",
    problem: "Auto clickers don't really know what's going on. They click the wrong window, fight you for the mouse, or just stop and you don't know why.",
    bet: "Sapi can check that it's on the right window before it clicks, stops when you move the mouse, and tells you why it stopped.",
    decisions: [
      ["You always win", "If you move the mouse or type, Sapi stops. It won't take it back unless you turned that on, because that would be scary."],
      ["It checks before every click", "Not just at the start. Windows move and pages load slow, so the next click could land somewhere else."],
      ["I built on Move Mouse, I didn't start over", "It's an open-source app that already works, so I kept what was good, added what I needed, and kept the credit and license."],
    ],
    path: ["Add your steps", "Try it without real clicks", "Pick the window", "Start it and let go", "Move the mouse to stop"],
    next: "Screen checks are set up in a file for now, so that needs a proper editor. I also want to compare them with just waiting a few seconds.",
  },
  kain: {
    line: "Not eating your free lunch? Give the QR to someone who will.",
    problem: "There's a free lunch QR every day, but some people skip lunch or work from home. Sayang, because someone else in the office would gladly eat it.",
    bet: "One tap to give it away, and whoever claims it first gets it. It also has polls for where to eat, and games, because it's lunch break.",
    decisions: [
      ["Only one person can get it", "Two people can tap at the same time, so the database decides who was first. No QR gets claimed twice."],
      ["WFH days are automatic", "Set your days once and your QR gets shared at 9:00 AM. You get a reminder at 8:30 in case you're going in after all."],
      ["It doesn't notify everyone each time", "I thought about it, but it would message whole groups every time someone skips lunch. People would turn it off."],
    ],
  },
  tambayan: {
    line: "A group chat where your friends and your AIs sit at the same table.",
    problem: "I use Claude, ChatGPT and Gemini, but none of them know what I told the others. So I end up copying and pasting between them, and my friends can't join in.",
    bet: "So I'm putting everyone in one chat with one shared memory. You ask something, the AIs answer you and each other, then one of them sums it up.",
    decisions: [
      ["They stop and ask you", "AIs can go around in circles. One of them acts as the referee, and if the decision is really yours, the chat waits for you."],
      ["AIs can't just change the memory", "They can suggest what to remember, but the owner has to approve it."],
      ["No surprise charges", "When an AI reaches the limit of your plan, it rests. It never goes into paid extra usage."],
    ],
    path: ["Get invited", "Pick who should answer", "Ask something", "Let them talk", "Read the summary"],
    next: "I still have to try it with real AIs online, and on a real phone.",
  },
  galaw: {
    line: "Workouts and fasting for people whose week never goes as planned.",
    problem: "Most workout plans assume you have the same free hour every day. But there's overtime, there's badminton, and some days you're just tired.",
    bet: "So Galaw asks how much time, space and energy you have today, then builds the workout around that.",
    decisions: [
      ["It tells you what it changed", "If the workout gets shorter, it says what was cut. It doesn't secretly lessen your rest."],
      ["Stopping early is fine", "You can end a fast early and it won't scold you. It's a timer."],
      ["It saves on your phone first", "Gym signal is bad, so your set is saved on the phone before anything goes online."],
    ],
  },
  spend: {
    line: "For when you have all the spend data but don't know where to look first.",
    problem: "Dashboards show a lot of numbers, but you still end up asking \"so what do I check?\" And a buyer doesn't need the same view as a manager.",
    bet: "You get the overview first. Then there's a guided part that asks what you want to find out and walks you to it.",
    decisions: [
      ["Overview first, details after", "I didn't want to put everything on one screen. If you want to go deeper, there's a separate flow for that."],
      ["You only see what your role should see", "The data is filtered before it reaches the charts or the chat, not just hidden on the screen."],
      ["It works without AI", "The findings still show up if AI is off. If it's on, it only gets summaries and a small sample."],
    ],
    path: ["Open your view", "Look at where the money goes", "Pick a question", "Read the findings", "Check the details"],
    next: "I want to give people an actual task and see if they know what to do next, not just if they can read the chart.",
  },
  fraud: {
    line: "Shows which credit memos to check first, and tells you why.",
    problem: "A risk score on its own is hard to trust. If it only says 87, you either believe it blindly or you ignore it.",
    bet: "So every flagged case shows what triggered it and goes into a queue. A person still makes the call.",
    decisions: [
      ["A score has to lead somewhere", "Each case goes to Investigate, Review or Straight-through, so you're not just looking at a list of numbers."],
      ["The reasons come from rules", "You can see which rule fired. The AI explanation is only extra."],
      ["It hides details before using AI", "The case info gets masked first, before anything is sent out."],
    ],
    path: ["Score the credit memo", "Put it in the right queue", "Read why it was flagged", "Look into it", "Decide"],
    next: "I want to check if reviewers really get why something was flagged, and if they're comfortable saying the system is wrong.",
  },
  nwg: {
    line: "All the guides and calculators for The Wrestling Game in one place.",
    problem: "The guides were in long documents, and if you wanted to plan an upgrade you had to do the math yourself.",
    bet: "I put the guides in one searchable site and made calculators for the math people kept repeating.",
  },
  slotwise: {
    line: "Finds the nearest parking slot that fits, and works out the fee.",
    problem: "Parking sounds simple, but two cars can't get the same slot, a big car needs a big slot, and people will question the fee.",
    bet: "It gives the closest open slot that fits the car, and shows how it got the fee so anyone can check.",
    decisions: [
      ["Two cars can't get the same slot", "The slot gets locked while it's being assigned, so even if two requests come in together, only one gets it."],
      ["The fee rules are kept separate", "That made them easy to test, and it helped me find a real bug: a car returning after more than an hour was still charged as one stay."],
      ["Payment is only a demo", "No real money moves. I wanted to get the slots and the fees right first."],
    ],
    path: ["Car arrives", "Get the nearest slot", "See the fee so far", "Pay", "Leave before the time on the pass"],
    next: "I need to test many cars parking at the same time on a real database, to be sure a slot never gets given twice.",
  },
  roomledger: {
    line: "A simple room list for small hotels, so you know what's free.",
    problem: "The first thing the front desk gets asked is if there's a room. You shouldn't have to go through a whole list to answer that.",
    bet: "What's free is at the top, then you can search or filter the rest.",
    decisions: [
      ["It saves in the browser", "It's a small app, so I didn't want to make people set up a server just to list rooms."],
      ["Bad data doesn't break it", "If the saved list gets damaged, it keeps a backup copy and still opens."],
    ],
  },
  inkwell: {
    line: "A place for short posts. That's really it.",
    problem: "I wanted something for writing and reading short posts, without all the other things that come with it.",
    bet: "So it only has posts. You write one, you read one, and the page is made for reading.",
    decisions: [
      ["It warns you before you overwrite someone", "If somebody edited the post while you were editing too, it tells you first."],
      ["The demo keeps your posts to yourself", "On the live demo, what you write stays in your own browser, so you can try it freely."],
    ],
  },
  backlog: { line: "Move a card and it moves right away. If saving fails, it goes back." },
  recipe: { line: "Type what's in your fridge and it tells you what you can cook." },
  detector: { line: "Your camera sees it, the browser names it. No video gets sent anywhere." },
  giphy: { line: "Search GIFs, save the ones you like." },
  playible: { line: "Fantasy sports on NEAR. I worked on this at Anteriore." },
};
