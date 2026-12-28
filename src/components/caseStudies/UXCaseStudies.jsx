import React from "react";
import "./uxCaseStudies.css";
import BAYAD from "../../assets/bayad-screens.webp";
import SPEND from "../../assets/spend-master.jpg";
import FRAUD from "../../assets/fraud-master.jpg";
import DESENSITIZER from "../../assets/desensitizer-screen.webp";
import SAPI from "../../assets/sapi-screen.webp";
import BANTAY from "../../assets/bantay-screen.webp";
import ENGINEERING from "../../assets/engineering-case-study.jpg";
import SectionHeader from "../sectionHeader/SectionHeader";
import Mascot from "../mascot/Mascot";

// Case-study narratives describe observable product features and the decisions
// those flows are designed to support. They intentionally do not claim
// interviews, usability testing, commercial impact, or metrics without evidence.
const caseStudies = [
  {
    number: "01",
    id: "desensitizer-case-study",
    category: "AI governance · Local-first privacy · Experimental",
    title: "Desensitizer & AI Desensitizer",
    subtitle: "Protect identifying details without erasing the rules people need to analyze.",
    problemLine:
      "Removing every term makes a document less useful, but leaving names or contacts in place can expose identifying details.",
    solutionLine:
      "A local workflow suggests identifying spans, lets the analyst decide, and checks the protected copy before release.",
    image: DESENSITIZER,
    alt: "Desensitizer screenshot with made-up findings, each with a decision, confidence and replacement token",
    url: "https://github.com/josephvillanueva/Desensitizer",
    linkLabel: "Explore the source",
    status: "Experimental Windows applications. Not an anonymity or compliance guarantee.",
    format: "Source-based product and AI-governance walkthrough",
    audience: "Analysts preparing approved business documents for later AI-assisted review",
    scope: "Privacy workflow · Human review · Local AI orchestration · Document preservation",
    challenge:
      "Removing every number or business term makes a document less useful. Leaving names, company references or contact details in place can expose identifying information. The product has to distinguish those spans while retaining the conditions, quantities and table relationships that explain how the business works.",
    goal:
      "Make document preparation a deliberate local workflow: suggest identifying spans, let the analyst decide, preserve useful context and check the protected copy before it is released. Uploading to a cloud service remains a separate, user-controlled action.",
    flow: [
      "Open an encrypted project",
      "Scan and review locally",
      "Choose Replace, Keep or Review",
      "Validate the protected copy",
      "Retain the project to restore tokens",
    ],
    decisions: [
      {
        title: "Keep sensitive processing local",
        detail:
          "Both applications combine deterministic checks with local detector workers. The base version uses Qwen for contextual review; AI Desensitizer adds NuExtract and Gemma reviewers. More reviewers introduce latency and disagreement, so agreement is not presented as proven accuracy.",
      },
      {
        title: "Preserve context, not identifying spans",
        detail:
          "Replacement tokens and encrypted mapping decisions support later rehydration. The document pipeline aims to retain business rules and native table context, while removing unsupported pictures and embedded content rather than claiming to analyze them.",
      },
      {
        title: "Make uncertainty actionable",
        detail:
          "Replace, Keep and Review states leave the analyst in control. Incomplete checks and detected residue block export. Recovery guidance explains the next step, and a final local safety check does not turn the result into an anonymity certification.",
      },
    ],
    outcome:
      "The implementation demonstrates two offline Windows document-preparation tools, local model orchestration, encrypted project mappings, token restoration and fail-closed export checks. Synthetic benchmarks and regression tests inform iteration; their results are not a measured guarantee for an unseen document or proof of cloud-model parity.",
    next:
      "Evaluate held-out documents for missed identifiers, false positives, alias consistency and business-rule preservation. Validate end-to-end recovery, accessibility, runtime and memory on the intended work laptop, and review model-use and document-handling requirements before organizational distribution.",
  },
  {
    number: "02",
    id: "sapi-case-study",
    category: "Desktop automation · Windows · Safety",
    title: "Sapi",
    subtitle: "Mouse and keyboard automation that gives control back the moment you want it.",
    problemLine:
      "Click automation often runs blind: it can click the wrong window, fight you for the mouse, or stop without saying why.",
    solutionLine:
      "Sapi can require the right window before every click, stops when you take over, and says why it stopped.",
    image: SAPI,
    mascot: "sapi",
    alt: "Sapi settings with a sample list of steps and the options for a recorded scroll, and the small card showing the running profile, its time in this pass and a Stop button",
    links: [
      { url: "https://github.com/josephvillanueva/React-Portfolio/releases/download/sapi-1.0.9/Sapi-1.0.9-portable.zip", label: "Download Sapi", arrow: "↓" },
      { url: "https://github.com/josephvillanueva/React-Portfolio/releases/tag/sapi-1.0.9", label: "Release notes" },
    ],
    status: "Windows 10 and 11, 64-bit and 32-bit (11 MB zip). Built on Move Mouse, an open-source app by sw3103.",
    format: "Source-based product walkthrough with sample data",
    audience: "Someone repeating the same clicks and keys on their own Windows PC",
    scope: "Desktop UX · Automation safety · Windows integration",
    challenge:
      "An automation tool uses the same mouse and keyboard as the person at the desk. If a window moves, a page loads slowly or the person comes back, the next click can land in the wrong place. The original app also had to be extended without breaking existing layouts.",
    goal:
      "Make a run easy to start, watch and interrupt. Build it from named steps, try it without sending input, and always show what is running or why it stopped.",
    features: [
      { title: "Step-by-step runs", detail: "Click, scroll, move, type, wait, open an app, or run a command or script. Drag steps to reorder them." },
      { title: "Record a scroll", detail: "Hold the mouse still to save the spot, then scroll the page. Sapi saves how far you went." },
      { title: "Wheel or jump", detail: "Scroll turn by turn over a time you set, so long lists can load, or jump there at once. The next step waits for the page to settle." },
      { title: "Target window", detail: "Optionally stops when the chosen window isn't in front or something covers the pointer." },
      { title: "Instant takeover", detail: "Typing or moving the mouse stops or pauses the run. You can let it keep going when only the mouse moves." },
      { title: "Screen checks", detail: "Waits for a color or image, then continues, restarts or skips ahead." },
      { title: "Named profiles", detail: "Create, switch, import and export them, with backups. Programs and scripts in an imported profile stay off until you approve them." },
      { title: "Schedules and blackouts", detail: "Set start, stop and quiet times, and see what comes next. A scheduled stop can never start a run." },
      { title: "Stop alerts", detail: "Optionally sends a phone message through Bantay when a run fails or finishes by itself." },
      { title: "Dry run", detail: "Logs every step in order without clicking or typing." },
      { title: "Commands and phone status", detail: "Control it from the command line, and check it from a phone on a private, read-only page." },
      { title: "Built-in help", detail: "Explains every feature, with a search that works offline." },
    ],
    flow: [
      "Build the steps or import a profile",
      "Try it as a dry run",
      "Choose the target window",
      "Start and let go of the mouse",
      "Take over at any time",
    ],
    decisions: [
      {
        title: "The person always wins",
        detail:
          "Real mouse movement or typing interrupts the run, while small nudges are ignored. Resuming after a chosen idle time is optional, so Sapi never takes the mouse back unexpectedly by default.",
      },
      {
        title: "Check before every input",
        detail:
          "With a target window set, its title is checked before each click or key press, not only at the start. It can't prove that a button is still in the same place, which is what screen checks are for.",
      },
      {
        title: "Extend, don't rewrite",
        detail:
          "Building on Move Mouse kept its proven actions and layout format. The new parts live in small separate files, and the license and credit stay in place.",
      },
    ],
    outcome:
      "The app includes a redesigned interface in light and dark themes, a guarded run loop, profile backups, a command line, a private phone page, and tests that replace the mouse and keyboard with stand-ins.",
    next:
      "Add an editor for screen checks, which are set up in a file today, and compare them with fixed waits for speed and missed clicks.",
  },
  {
    number: "03",
    id: "bantay-case-study",
    category: "Browser extension · Alerts · Local-first",
    title: "Bantay",
    subtitle: "Follow one number on any web page and hear about it when it matters.",
    problemLine:
      "Many pages have no alerts of their own, and watching a whole page can mean a message for every small change.",
    solutionLine:
      "Right-click the exact text or number to follow, choose when it matters, and get a message in plain words.",
    image: BANTAY,
    mascot: "bantay",
    alt: "Bantay with a made-up desk lamp script: its price trigger is met, stock is being watched and a voucher can't be read, and it sends a Telegram message when any trigger is met",
    status: "Personal project for Firefox on Windows.",
    format: "Source-based product walkthrough with sample data",
    audience: "Someone waiting on a price, a seat, a status or a limit on a web page",
    scope: "Browser extension · Interaction design · Local service",
    challenge:
      "The useful part of a page is often one number deep inside it, sometimes behind a sign-in. A tracker has to find that part again after the page changes, tell a slow page from a missing value, and avoid sending the same alert twice.",
    goal:
      "Let someone point at what they care about, describe when it matters without writing code, and trust that a quiet phone means nothing happened.",
    features: [
      { title: "Track this", detail: "Right-click any text or number in Firefox to follow just that part." },
      { title: "Plain conditions", detail: "Alert when it changes, appears, contains a word or passes a limit. Combine up to nine parts." },
      { title: "Your own words", detail: "Write the message, with the live value and the old one filled in." },
      { title: "Your alert channels", detail: "Telegram, Discord, Slack, ntfy or any web address." },
      { title: "Alerts that wait", detail: "Saved before sending and retried after an outage or restart, with the original time." },
      { title: "Less noise", detail: "Reminders, loudness and quiet hours, with no repeat when only the wording changes." },
      { title: "Problem warnings", detail: "Tells you when a part goes missing, a page needs a sign-in, Firefox stops checking or a routine can't be reached." },
      { title: "Claude routines", detail: "An alert can start a chosen AI routine, limited to the access you allow." },
      { title: "Alerts from other apps", detail: "Another program on the same PC, such as Sapi, can send its alerts through Bantay." },
      { title: "Test mode", detail: "Shows what would be sent or started without doing it." },
      { title: "Check progress and history", detail: "Each tracker shows when it is being checked. Colored bars keep up to 40 checks, and a timeline lists alerts and problems." },
      { title: "A dog that barks", detail: "The animated dog barks twice, without sound, when you open Bantay and as Check all finishes each tracker." },
      { title: "Built-in help", detail: "Explains every feature, with a search that works offline." },
    ],
    flow: [
      "Right-click the part to follow",
      "Choose when to alert",
      "Preview the message",
      "Bantay checks in the background",
      "Get the alert and open the page",
    ],
    decisions: [
      {
        title: "Keep the extension small",
        detail:
          "Firefox only reads pages. Rules, messages and channels live in the local service, so most improvements don't need a new signed extension.",
      },
      {
        title: "Stay on the computer",
        detail:
          "The service answers only on the same PC, and Firefox asks before reading each new website. Page content isn't uploaded; only the alert text goes to the channel you pick.",
      },
      {
        title: "Separate the condition from the message",
        detail:
          "A number that keeps moving past its limit is one event, not a new alert each time. Tracking the condition on its own keeps the phone quiet without missing the next real change.",
      },
    ],
    outcome:
      "The tool includes exact element tracking, combined conditions, five kinds of alert channel, a saved alert queue, an activity timeline, routine starts, and automated tests for the rules and the extension.",
    next:
      "Test whether a first-time user can set up a useful tracker without help, and measure how often tracked parts survive real website redesigns.",
  },
  {
    number: "04",
    id: "bayad-case-study",
    category: "Personal finance · Multi-person workflows",
    title: "Bayad",
    subtitle: "Making shared expenses understandable from purchase to payment.",
    problemLine:
      "Item-level shares, discounts, service charges and reimbursements all change what each person owes, so splitting is rarely simple division.",
    solutionLine:
      "Itemized splitting with separate payment recording and approval shows each person's share and what has actually been paid.",
    image: BAYAD,
    mascot: "bayad",
    alt: "Bayad expense-sharing application preview",
    url: "https://bayad-na.vercel.app/",
    linkLabel: "Explore Bayad",
    audience: "People sharing bills, expenses, and settlements",
    scope: "Product flow · Interaction design · Full-stack delivery",
    challenge:
      "Splitting an expense is rarely just dividing a total. Item-level shares, discounts, service charges, reimbursements, and payment status can all change what each person owes.",
    goal:
      "Help every participant answer two questions without reconstructing the math: what is my share, and what has actually been paid?",
    flow: [
      "Record an expense",
      "Allocate items and adjustments",
      "Review individual shares",
      "Record or approve payment",
      "Reconcile balances",
    ],
    decisions: [
      {
        title: "Keep calculation and settlement distinct",
        detail:
          "An amount owed is not the same as an amount settled. Separate payment recording and approval make the progression explicit.",
      },
      {
        title: "Preserve the details behind a total",
        detail:
          "Itemized costs, service charges, and discounts are part of the expense model so people can understand where their share came from.",
      },
      {
        title: "Surface changes across participants",
        detail:
          "Shared data and realtime updates keep balances consistent when another person records a payment or changes an expense.",
      },
    ],
    outcome:
      "The application includes itemized expense splitting, payment records and approvals, account tracking, proof storage, reminders, and shared updates.",
    next:
      "Test whether a first-time participant can verify a complex bill and confirm a settlement without asking the expense creator for help.",
  },
  {
    number: "05",
    id: "spend-case-study",
    category: "Enterprise UX · Decision support",
    title: "Spend Master",
    subtitle: "Helping people move from procurement data to a useful question.",
    problemLine:
      "A dashboard can show many numbers without helping someone decide where to investigate, and roles need different detail.",
    solutionLine:
      "An overview leads into a guided analysis with role-scoped data and local findings that work without AI.",
    image: SPEND,
    alt: "Spend Master dashboard with a plum header, total spend as the headline and the split by business unit",
    url: "https://spend-master-demo.netlify.app/",
    linkLabel: "Explore Spend Master demo",
    audience: "Procurement and business users exploring spend patterns",
    scope: "Information architecture · Dashboard flows · Prototype",
    challenge:
      "A dashboard can show many numbers without helping someone decide where to investigate. Different roles also need different levels of detail.",
    goal:
      "Create a path from an overview of spend to a focused analysis and a clear explanation of the resulting findings.",
    flow: [
      "Open a role-scoped view",
      "Scan spend patterns",
      "Choose an analysis",
      "Review findings",
      "Investigate details",
    ],
    decisions: [
      {
        title: "Use progressive disclosure",
        detail:
          "The dashboard gives an overview first; an analysis wizard provides a separate, more deliberate path into deeper questions.",
      },
      {
        title: "Respect the viewer's data scope",
        detail:
          "Role scoping applies before transactions reach dashboard, analysis, or chat surfaces.",
      },
      {
        title: "Make AI an enhancement, not a dependency",
        detail:
          "Local findings remain available without AI. The optional AI route receives summaries and a limited sample rather than unrestricted raw data.",
      },
    ],
    outcome:
      "A working prototype demonstrates a procurement dashboard, guided analysis, role-scoped data, and optional AI-assisted findings.",
    next:
      "Give users realistic investigation tasks and check whether they can identify the next action, not just interpret a chart.",
  },
  {
    number: "06",
    id: "fraud-case-study",
    category: "Enterprise UX · Explainable review",
    title: "Fraud Master",
    subtitle: "Making a risk signal actionable without hiding the reasoning.",
    problemLine:
      "A risk score alone invites overconfidence; reviewers need a clear reason for each flag and a human decision.",
    solutionLine:
      "Rules route cases to Investigate, Review or Straight-through, with case-level explanations beside each triage.",
    image: FRAUD,
    alt: "Fraud Master case queue on a dark screen, with credit memos ranked by risk score",
    url: "https://fraud-master-demo.netlify.app/",
    linkLabel: "Explore Fraud Master demo",
    audience: "Reviewers triaging credit-memo risk",
    scope: "Decision-support flow · Review states · Prototype",
    challenge:
      "A risk score alone can encourage overconfidence. Reviewers need a usable queue, a clear reason for a flag, and a route to a human decision.",
    goal:
      "Translate risk signals into understandable review priorities while preserving the ability to investigate.",
    flow: [
      "Score a credit memo",
      "Route by review status",
      "Read the reason",
      "Investigate the case",
      "Make a reviewer decision",
    ],
    decisions: [
      {
        title: "Connect scores to review states",
        detail:
          "Rules route generated cases to Investigate, Review, or Straight-through instead of leaving every record as an undifferentiated score.",
      },
      {
        title: "Give explanations a defined place",
        detail:
          "Case-level reasoning accompanies the triage, while optional AI explanations supplement the underlying rules.",
      },
      {
        title: "Reduce unnecessary exposure",
        detail:
          "Case information is masked locally before it is sent to any optional AI proxy.",
      },
    ],
    outcome:
      "The prototype demonstrates rule-based credit-memo scoring, triage queues, case explanations, and privacy-conscious AI assistance.",
    next:
      "Test whether reviewers understand why a case was flagged and can override or investigate a recommendation appropriately.",
  },
  {
    number: "07",
    id: "engineering-case-study",
    category: "Software architecture · Full-stack engineering",
    title: "Slotwise, Roomledger & Inkwell",
    subtitle: "Three small products held to one production engineering standard.",
    problemLine:
      "When business rules live inside resolvers, components or route handlers, they can only be tested by running the whole stack, and they drift between client and server.",
    solutionLine:
      "Each product keeps its rules in plain, tested code, puts storage behind an interface, validates every boundary and gates every pull request.",
    image: ENGINEERING,
    alt: "Slotwise, Roomledger and Inkwell screenshots under the heading Three products, one engineering standard",
    links: [],
    format: "Source-based engineering walkthrough",
    audience: "Parking operators, small hotel front desks, and writers publishing short posts",
    scope: "Domain modeling · Concurrency · Data contracts · Automated testing · CI",
    challenge:
      "Each product has rules that cost money or trust when they are wrong: a parking fee, a slot given to two cars, a room list lost after a bad save, an API that leaks a database error. Rules buried in framework code are slow to test and easy to break when the framework changes.",
    goal:
      "Keep the rules in plain code that tests can run in milliseconds, make every boundary explicit (GraphQL, REST, browser storage, the database), and fail safely and visibly when something outside the app misbehaves.",
    flow: [
      "Model rules as pure functions",
      "Put storage behind a port",
      "Validate at every boundary",
      "Fail safely and visibly",
      "Gate every pull request",
    ],
    decisions: [
      {
        title: "Keep business rules framework-free",
        detail:
          "Slotwise's nearest-fit allocation and fee rules, and Roomledger's room rules and counts, are pure functions with no framework imports. Inkwell's limits live in one shared package used by the client form, the Zod schemas and the Mongoose schema, so they cannot drift. Isolating the fee rules exposed a real billing bug, where a car returning after more than an hour was charged as a continuing stay, and it is now fixed and covered by tests.",
      },
      {
        title: "Design for concurrency and bad data",
        detail:
          "Slotwise parks and checks out in one transaction with the chosen slot row locked, so two requests cannot take the same slot, and lot creation is atomic. Roomledger validates stored data on load, migrates older versions and backs up corrupt data instead of crashing. Inkwell retries its database connection with backoff, separates liveness from readiness, and applies request timeouts and write rate limits.",
      },
      {
        title: "Test without infrastructure",
        detail:
          "Persistence sits behind interfaces with in-memory implementations of the same contract, so 393 tests across the three repositories run without a database. Strict TypeScript, type-aware linting, GitHub Actions and CircleCI run on every pull request, and each repository records its decisions in an architecture document and ADRs.",
      },
    ],
    outcome:
      "Three documented repositories with layered architecture, strict typing and 393 automated tests (145 Slotwise, 107 Roomledger, 141 Inkwell). Dependency alerts were cleared by replacing end-of-life test and lint tooling (Karma, Jest 29, ESLint 8) rather than dismissing them.",
    next:
      "Run Slotwise's transactions, row locks and first migration against a real PostgreSQL, add CI integration tests for Inkwell's Mongoose repository against a disposable database, and load-test concurrent parking to confirm a slot is never assigned twice.",
  },
];

const UXCaseStudies = () => (
  <section id="case-studies" className="ux_cases" aria-labelledby="ux_cases_title">
    <div className="container ux_cases_header">
      <SectionHeader
        id="ux_cases_title"
        eyebrow="Product thinking"
        title="Featured work"
        lead="A product is more than its final screen. These walkthroughs connect the user problem, task flow, interaction choices, and what was implemented. Where outcomes haven't been measured, I show what I'd validate next."
      />
      <div className="ux_cases_guide" aria-label="How to read these case studies">
        <span>01 / Problem</span>
        <span>02 / User flow</span>
        <span>03 / Design choices</span>
        <span>04 / Next validation</span>
      </div>
    </div>

    <div className="container ux_cases_list">
      {caseStudies.map((study, index) => (
        <details
          className="ux_case"
          id={study.id}
          key={study.id}
          open={index === 0}
        >
          <summary className="ux_case_summary">
            <div className="ux_case_image">
              <img src={study.image} alt={study.alt} loading="lazy" />
              {study.mascot && <Mascot name={study.mascot} />}
            </div>
            <div className="ux_case_teaser">
              <span className="ux_case_number">{study.number} / {String(caseStudies.length).padStart(2, "0")}</span>
              <p className="ux_case_category">{study.category}</p>
              <h3>{study.title}</h3>
              <p className="ux_case_subtitle">{study.subtitle}</p>
              <dl className="ux_case_snapshot">
                <div>
                  <dt>Problem</dt>
                  <dd>{study.problemLine}</dd>
                </div>
                <div>
                  <dt>Solution</dt>
                  <dd>{study.solutionLine}</dd>
                </div>
              </dl>
              <span className="ux_case_expand">
                <span className="ux_case_read">Read the case study</span>
                <span className="ux_case_chevron" aria-hidden="true">↓</span>
              </span>
            </div>
          </summary>

          <div className="ux_case_body">
            <div className="ux_case_meta" aria-label="Project context">
              <div>
                <span className="ux_case_meta_label">Designed for</span>
                <p>{study.audience}</p>
              </div>
              <div>
                <span className="ux_case_meta_label">Work showcased</span>
                <p>{study.scope}</p>
              </div>
              <div>
                <span className="ux_case_meta_label">Format</span>
                <p>{study.format || "Product and interaction walkthrough"}</p>
              </div>
            </div>

            <div className="ux_case_two_columns">
              <div>
                <h4>01 / The design challenge</h4>
                <p>{study.challenge}</p>
              </div>
              <div>
                <h4>The experience to design</h4>
                <p>{study.goal}</p>
              </div>
            </div>

            {study.features && (
              <div className="ux_case_features">
                <h4>Features</h4>
                <ul className="ux_case_feature_grid">
                  {study.features.map((feature) => (
                    <li key={feature.title}>
                      <strong>{feature.title}</strong>
                      <span>{feature.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="ux_case_flow_block">
              <h4>02 / The main task flow</h4>
              <ol className="ux_case_flow">
                {study.flow.map((step, stepIndex) => (
                  <li key={step}>
                    <span className="ux_case_step_number" aria-hidden="true">
                      {stepIndex + 1}
                    </span>
                    <span className="ux_case_step_label">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="ux_case_flow_note">
                A simplified interaction map of the current product, not a
                reproduced research artifact.
              </p>
            </div>

            <div className="ux_case_decisions">
              <h4>03 / Decisions and trade-offs</h4>
              <div className="ux_case_decision_layout">
                <figure className="ux_case_figure">
                  <img
                    src={study.image}
                    alt=""
                    width="1280"
                    height="800"
                    loading="lazy"
                  />
                  <figcaption>{study.title} product preview</figcaption>
                </figure>
                <div className="ux_case_decision_grid">
                  {study.decisions.map((decision) => (
                    <div className="ux_case_decision" key={decision.title}>
                      <h5>{decision.title}</h5>
                      <p>{decision.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ux_case_two_columns ux_case_conclusion">
              <div>
                <h4>What the product demonstrates</h4>
                <p>{study.outcome}</p>
              </div>
              <div>
                <h4>04 / What I would validate next</h4>
                <p>{study.next}</p>
              </div>
            </div>

            <div className="ux_case_actions">
              {study.url && <a
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {study.linkLabel} ↗
              </a>}
              {study.links?.map((link, linkIndex) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkIndex === 0 ? "btn btn-primary" : "btn"}
                >
                  {link.label} {link.arrow ?? "↗"}
                </a>
              ))}
              {study.status && <p className="ux_case_status">{study.status}</p>}
              <a href="#contact" className="ux_case_contact_link">
                Discuss this project →
              </a>
            </div>
          </div>
        </details>
      ))}
    </div>
    <p className="container ux_cases_note">
      These stories describe implemented experiences and design rationale, not
      unverified research findings or claimed performance improvements.
    </p>
  </section>
);

export default UXCaseStudies;
