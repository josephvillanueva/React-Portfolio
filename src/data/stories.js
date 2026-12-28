// What each product page says, the way Joseph writes: one thought per line, no
// period at the end, reason first. A new line in the text is a new line on the
// page. Only facts from the products, no made-up research or results.
export const stories = {
  bayad: {
    line: "For when the bill comes and nobody wants to do the math",
    saidNo: "Letting people pay inside the app",
    problem: "Splitting a bill sounds easy until someone didn't drink, someone has a discount, there's a service charge and two people already paid\nThen it's all in the group chat and nobody knows who still owes who",
    bet: "So I made it split by what you actually ordered and it keeps track of who already paid\nYou just check how much is yours and if it's settled",
    decisions: [
      ["Bayad doesn't hold your money", "Payment gateways charge per transaction and I'd need a registered business\nSo you just pay in GCash or your bank like usual, then upload the proof"],
      ["It's only paid when they confirm it", "Anyone can tap paid so the one who got the money has to confirm it"],
      ["No simplify debts", "It's fewer transfers but then you're paying someone you never owed\nIt just gets confusing"],
    ],
    path: ["Add the spend", "Put in who had what", "Everyone sees their share", "Pay and upload the proof", "They confirm it"],
    next: "If someone new can check a complicated bill and settle it without asking the person who added it",
  },
  desensitizer: {
    line: "Takes the names out of a document before you give it to an AI",
    saidNo: "Calling the result anonymous",
    problem: "People want to use AI on work documents but there are names, companies and contact details in there\nIf you just delete everything, the AI has nothing to work with",
    bet: "So it finds the sensitive parts, swaps them, and leaves the rest\nIt all runs on your own computer and you can put the real names back after",
    decisions: [
      ["You still decide", "The app just suggests because it can be wrong\nYou pick if you want to replace, keep or review"],
      ["It won't export if it's not sure", "If it still sees something left behind, you can't export yet\nIt tells you what to fix"],
      ["I don't call it anonymous", "It would sound better but I can't prove that\nSomeone still has to read it before sharing"],
    ],
    path: ["Open a project", "Let it scan on your computer", "Replace, keep or review", "Check the copy", "Put the names back later"],
    next: "How many names it misses on documents it hasn't seen before and how many it flags by mistake",
  },
  bantay: {
    line: "Watches a number on a web page so you don't have to keep refreshing",
    saidNo: "Sending an alert for every small change",
    problem: "Sometimes you're just waiting for one thing on a page like a price or a stock count but the site has no alerts so you keep going back to check",
    bet: "So you just right-click the number and say when you want to know\nBantay messages you when it happens",
    decisions: [
      ["One alert, not twenty", "If the price goes past your limit and keeps moving, that's still just one alert\nIf it kept messaging you, you'd just mute it"],
      ["It saves the alert first", "So if your internet drops, it keeps trying even after a restart"],
      ["It stays on your computer", "The pages don't get uploaded anywhere\nOnly the alert goes out, to the app you picked"],
    ],
    path: ["Right-click what you want to watch", "Say when to alert you", "Check the message", "Leave it running", "Get the message"],
    next: "If a new user can set one up without help and if it still finds the number after the site changes its design",
  },
  sapi: {
    line: "Does the repetitive clicking for you and stops when you touch the mouse",
    saidNo: "Taking the mouse back on its own by default",
    problem: "Auto clickers don't really know what's happening\nThey click the wrong window, fight you for the mouse, or just stop and you don't know why",
    bet: "So Sapi can check if it's on the right window first\nIt stops when you move the mouse and it tells you why it stopped",
    decisions: [
      ["You always win", "If you move the mouse or type, it stops\nIt won't take the mouse back unless you turned that on"],
      ["It checks before every click", "Not just at the start because windows move and pages load slow"],
      ["I didn't start from zero", "It's built on Move Mouse, which is open source and already works\nI kept the credit and the license"],
    ],
    path: ["Add your steps", "Try it without real clicks", "Pick the window", "Start it and let go", "Move the mouse to stop"],
    next: "Screen checks are still set up in a file, so that needs a proper editor",
  },
  kain: {
    line: "Not eating your free lunch? Give the QR to someone who will",
    saidNo: "Notifying the whole group every time",
    problem: "There's a free lunch QR every day but some people skip lunch or work from home\nSayang, someone else would gladly eat it",
    bet: "So you just tap once to give it away and whoever's first gets it\nThere are also polls for where to eat and games, because it's lunch break",
    decisions: [
      ["Only one person can get it", "Two people can tap at the same time so the database decides who was first"],
      ["WFH days are automatic", "You set your days once and your QR gets shared at 9:00 AM\nIt reminds you at 8:30 in case you're going in after all"],
      ["It doesn't notify everyone each time", "It would message whole groups every time someone skips lunch\nPeople would just turn it off"],
    ],
  },
  tambayan: {
    line: "A group chat where your friends and your AIs sit at the same table",
    problem: "I use Claude, ChatGPT and Gemini but they don't know what I told the others so I keep copying and pasting between them",
    bet: "So I'm putting everyone in one chat with one memory\nYou ask something, they answer you and each other, then one of them sums it up",
    decisions: [
      ["They stop and ask you", "AIs can go around in circles so one of them is like the referee, and if it's your decision, the chat waits for you"],
      ["They can't just change the memory", "They can suggest what to remember but the owner has to approve it"],
      ["No surprise charges", "When an AI reaches your plan's limit, it just rests\nIt doesn't use paid extra usage"],
    ],
    path: ["Get invited", "Pick who should answer", "Ask something", "Let them talk", "Read the summary"],
    next: "Trying it with real AIs online and on a real phone",
  },
  galaw: {
    line: "Workouts and fasting for when your week doesn't go as planned",
    problem: "Most workout plans think you have the same free hour every day but there's overtime, there's badminton, and some days you're just tired",
    bet: "So it asks how much time, space and energy you have today, then it makes the workout around that",
    decisions: [
      ["It tells you what it changed", "If the workout gets shorter, it says what it cut\nIt doesn't secretly lessen your rest"],
      ["Stopping early is fine", "You can end a fast early and it won't scold you\nIt's just a timer"],
      ["It saves on your phone first", "because gym signal is bad"],
    ],
  },
  spend: {
    line: "For when you have all the spend data but don't know where to look",
    problem: "Dashboards show a lot of numbers but you still end up asking, so what do I check?",
    bet: "So you see the overview first, then there's a guided part that asks what you want to find out",
    decisions: [
      ["Overview first", "I didn't want everything on one screen\nIf you want to go deeper, that's a separate flow"],
      ["You only see what your role should see", "It's filtered before it gets to the charts or the chat, not just hidden on the screen"],
      ["It works even without AI", "The findings still show up if AI is off\nIf it's on, it only gets summaries and a small sample"],
    ],
    path: ["Open your view", "See where the money goes", "Pick a question", "Read the findings", "Check the details"],
    next: "Giving people a real task and seeing if they know what to do next, not just if they can read the chart",
  },
  fraud: {
    line: "Shows which credit memos to check first and why",
    problem: "A risk score alone is hard to trust\nIf it just says 87, you either believe it or ignore it",
    bet: "So every flagged case shows what triggered it and a person still makes the call",
    decisions: [
      ["The score has to go somewhere", "Each case goes to Investigate, Review or Straight-through so it's not just a list of numbers"],
      ["The reasons come from rules", "You can see which rule it was\nThe AI explanation is just extra"],
      ["It hides the details before using AI", "The case info gets masked first before anything is sent"],
    ],
    path: ["Score the credit memo", "Put it in the right queue", "Read why it was flagged", "Look into it", "Decide"],
    next: "If reviewers really get why something was flagged and if they're okay with saying the system is wrong",
  },
  nwg: {
    line: "All the guides and calculators for The Wrestling Game in one place",
    problem: "The guides were in long documents and if you wanted to plan an upgrade, you had to do the math yourself",
    bet: "So I put the guides in one site you can search and made calculators for the math",
  },
  slotwise: {
    line: "Finds the nearest parking slot that fits and works out the fee",
    problem: "Parking sounds simple but two cars can't get the same slot, a big car needs a big slot, and people will question the fee",
    bet: "So it gives the closest slot that fits and shows how it got the fee so anyone can check",
    decisions: [
      ["Two cars can't get the same slot", "The slot gets locked while it's being assigned so even if two requests come in together, only one gets it"],
      ["The fee rules are separate", "It's easier to test that way\nIt's also how I found a real bug, where a car that came back after more than an hour was still charged as one stay"],
      ["Payment is just a demo", "No real money moves"],
    ],
    path: ["Car arrives", "Get the nearest slot", "See the fee so far", "Pay", "Leave before the time on the pass"],
    next: "A lot of cars parking at the same time on a real database to be sure a slot never gets given twice",
  },
  roomledger: {
    line: "A simple room list for small hotels so you know what's free",
    problem: "The first thing people ask the front desk is if there's a room\nYou shouldn't have to go through a whole list for that",
    bet: "So what's free is at the top, then you can search or filter the rest",
    decisions: [
      ["It saves in the browser", "So there's no server to set up just to list rooms"],
      ["Bad data doesn't break it", "If the saved list gets damaged, it keeps a backup and still opens"],
    ],
  },
  inkwell: {
    line: "A place for short posts, that's really it",
    problem: "I just wanted something for writing and reading short posts without all the other stuff",
    bet: "So it only has posts\nYou write one, you read one",
    decisions: [
      ["It warns you before you overwrite someone", "If someone else edited the post while you were editing, it tells you first"],
      ["The demo is just for you", "What you write on the live demo stays in your browser so you can try anything"],
    ],
  },
  backlog: { line: "You move a card and it moves right away, and if saving fails it goes back" },
  recipe: { line: "Type what's in your fridge and it tells you what you can cook" },
  detector: { line: "Your camera sees it, the browser names it, and no video gets sent anywhere" },
  giphy: { line: "Search GIFs and save the ones you like" },
  playible: { line: "Fantasy sports on NEAR, I worked on this at Anteriore" },
};
