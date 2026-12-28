import { PiArrowSquareOutBold, PiDownloadSimpleBold } from "react-icons/pi";
import ME from "../assets/me-about-portrait.jpg";
import CV from "../assets/Joseph_Villanueva_Resume.pdf";
import { usePage } from "../components/site/usePage";

const NUMBERS = [
  ["8 of 8", "ideas from the AI hackathon I ran became real projects at SMITS"],
  ["50", "officemates I trained in UI/UX, from business analysts to QA"],
  ["Nearly 8x", "revenue in three years at the 3D printing shop I help run"],
];

const ROLES = [
  ["Jul 2026 to now", "Systems Analyst, UI/UX Lead", "SMITS, Inc. (San Miguel Corporation)", "Turn business needs into requirements and acceptance criteria, support Product Owners with backlog and priorities, help govern the design system, and sit on the governing body for AI use"],
  ["Jul 2025 to Jun 2026", "IT Application Specialist, UI/UX", "SMITS, Inc. (San Miguel Corporation)", "Redesigned enterprise and legacy screens, from user flows and prototypes to specifications teams could build from"],
  ["Mar 2023 to Jun 2025", "Software Developer, Frontend", "Mashup Garage", "Led the redesign and performance work on Metrobank's branding website, and acted as the frontend team's informal technical lead"],
  ["Jun 2022 to Mar 2023", "Junior Cloud Engineer", "Senti AI", "Reworked starter templates so new projects took less setup, and contributed OCR and Google Cloud requirements for a finance portal that digitizes more than 50,000 files a month"],
  ["Nov 2021 to Jun 2022", "Frontend Developer", "Anteriore Inc.", "Built Playible.io from product requirements and led its move to NEAR Protocol and GraphQL"],
  ["Jul 2020 to now", "Strategic Marketing and Operations Lead", "A&J 3D Printing Services", "Run operations and go-to-market for a Shopee Preferred Seller, including concept, A/B and user testing for new products"],
  ["Dec 2019 to Nov 2021", "Founder and Product Design Engineer", "MetaTech Lab"],
  ["May 2018 to Dec 2019", "Product Design Engineer, Intern", "Proudcloud"],
];

const TOOLS = [
  ["Product", "Requirements, user stories, acceptance criteria, backlog, prioritization, discovery workshops, user flows, Figma, Jira"],
  ["AI", "Claude, ChatGPT, Gemini, Copilot and local models, plus governance, data masking and prototyping"],
  ["Build", "React, Next.js, Angular, TypeScript, C# and .NET, Tailwind CSS, Three.js"],
  ["Backend and cloud", "Node.js, Supabase, PostgreSQL, MongoDB, GraphQL, Google Cloud, Terraform"],
];

const PEOPLE = [
  ["Leonell Cruz", "https://www.linkedin.com/in/leonellcruz/", "teammate at Mashup Garage"],
  ["Alyssa Marcos", "https://www.linkedin.com/in/alyssamarcos/", "co-founder of A&J 3D Printing Services"],
  ["Gio Velez", "https://www.linkedin.com/in/gio-anton-velez-ab0aa1a7/", "colleague at MetaTech Lab and Senti AI"],
  ["Angelo Amadora", "https://www.linkedin.com/in/angelo-amadora-056b62201/", "team lead at Anteriore"],
  ["Kim Fajardo", "https://www.linkedin.com/in/kimpfajardo/", "colleague and mentor at Anteriore"],
];

export default function About() {
  usePage("About", "Joseph Villanueva, Systems Analyst and UI/UX Lead at SMITS, with a background in frontend engineering.");
  return (
    <div className="wrap page">
      <div className="about">
        <img src={ME} alt="Joseph Villanueva, smiling, in a black polo shirt" width="800" height="1200" />
        <div>
          <h1>I started as a developer, now I help decide what gets built</h1>
          <p>{"That helps a lot now that I write the requirements\nWhen a developer says something will take two sprints, I usually know why"}</p>
          <p>{"I work at SMITS, the IT company of San Miguel Corporation\nMost of my job is making sure what the business wants is something the team can really build\nI also help decide how we use AI at work, since I use it every day anyway"}</p>
          <p>{"What I really want next is a Product Owner role\nI already do a lot of it at work and on my own products, so I want it to be the actual job"}</p>
          <div className="actions">
            <a href={CV} download className="btn btn-primary"><PiDownloadSimpleBold aria-hidden="true" />Download CV</a>
            <a href="https://www.linkedin.com/in/josephgabrielgvillanueva/" className="btn" target="_blank" rel="noreferrer">LinkedIn<PiArrowSquareOutBold aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <dl className="numbers band">
        {NUMBERS.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{label}</dd></div>)}
      </dl>

      <section>
        <h2 className="page_sub">Experience</h2>
        <ol className="roles">
          {ROLES.map(([when, title, company, detail]) => (
            <li key={when}>
              <span className="roles_when">{when}</span>
              <div>
                <h3>{title}</h3>
                <p className="roles_company">{company}</p>
                {detail && <p>{detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band">
        <h2 className="page_sub">What I use</h2>
        <dl className="tools">
          {TOOLS.map(([group, list]) => <div key={group}><dt>{group}</dt><dd>{list}</dd></div>)}
        </dl>
      </section>

      <section>
        <h2 className="page_sub">People I&apos;ve worked with</h2>
        <ul className="people">
          {PEOPLE.map(([name, href, how]) => (
            <li key={name}><a href={href} target="_blank" rel="noreferrer">{name}</a>, {how}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
