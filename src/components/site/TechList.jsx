import {
  SiAngular, SiChakraui, SiChartdotjs, SiClaude, SiDotnet, SiExpress, SiFirefoxbrowser, SiGiphy,
  SiGooglecalendar, SiGraphql, SiJavascript, SiModelcontextprotocol, SiMongodb, SiMongoose, SiNear,
  SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPwa, SiPython, SiReact, SiReactquery,
  SiReactrouter, SiSupabase, SiTailscale, SiTailwindcss, SiTelegram, SiTensorflow, SiTypeorm,
  SiTypescript, SiVite, SiVitest, SiZod,
} from "react-icons/si";
import { PiBell, PiCpu, PiFileCSharp, PiPlugsConnected, PiTerminalWindow, PiWindowsLogoFill } from "react-icons/pi";

// Each entry: text to look for, logo, brand color. Black logos follow the text
// color so they stay visible in dark mode. Tools without a logo of their own
// get a plain icon. The first match wins, so longer names come first.
const LOGOS = [
  ["React Router", SiReactrouter, "#e5484d"],
  ["TanStack Query", SiReactquery, "#ff4154"],
  ["Pothos", SiGraphql, "#e10098"],
  ["GraphQL", SiGraphql, "#e10098"],
  ["Next.js", SiNextdotjs],
  ["React", SiReact, "#22a9cf"],
  ["TypeScript", SiTypescript, "#3178c6"],
  ["JavaScript", SiJavascript, "#d9b400"],
  ["Tailwind", SiTailwindcss, "#06a5c4"],
  ["Supabase", SiSupabase, "#2fae76"],
  ["PostgreSQL", SiPostgresql, "#4f86bd"],
  ["Web Push", PiBell],
  ["PWA", SiPwa, "#7c4dff"],
  ["Google Calendar", SiGooglecalendar, "#4285f4"],
  ["C#", PiFileCSharp, "#9b5fc0"],
  [".NET", SiDotnet, "#7b5be0"],
  ["WPF", PiWindowsLogoFill, "#1a8ad6"],
  ["Windows API", PiWindowsLogoFill, "#1a8ad6"],
  ["PowerShell", PiTerminalWindow, "#4a7fc4"],
  ["Python", SiPython, "#4b8bbe"],
  ["Local Model", PiCpu],
  ["Tailscale", SiTailscale],
  ["Firefox", SiFirefoxbrowser, "#f5721c"],
  ["Local HTTP API", PiPlugsConnected],
  ["Spoonacular API", PiPlugsConnected],
  ["Telegram", SiTelegram, "#26a5e4"],
  ["Claude", SiClaude, "#d97757"],
  ["Codex", PiTerminalWindow],
  ["MCP", SiModelcontextprotocol],
  ["Chart.js", SiChartdotjs, "#ff6384"],
  ["TypeORM", SiTypeorm, "#e8590c"],
  ["Chakra", SiChakraui, "#2bb3aa"],
  ["Vitest", SiVitest, "#6e9f18"],
  ["Vite", SiVite, "#8b5cf6"],
  ["Angular", SiAngular, "#e0234e"],
  ["Node.js", SiNodedotjs, "#4f9e44"],
  ["Express", SiExpress],
  ["MongoDB", SiMongodb, "#47a248"],
  ["Mongoose", SiMongoose, "#c0392b"],
  ["Zod", SiZod, "#4f7be0"],
  ["NEAR", SiNear],
  ["Postman", SiPostman, "#ff6c37"],
  ["TensorFlow", SiTensorflow, "#ff8f00"],
  ["COCO-SSD", PiCpu],
  ["GIPHY", SiGiphy, "#9b4dff"],
];

const logoFor = (name) => LOGOS.find(([text]) => name.includes(text));

// Tags that describe a feature, such as "Event Guides", aren't tools, so they
// have no logo and are left out.
export default function TechList({ items }) {
  const tools = items.filter(logoFor);
  if (!tools.length) return null;
  return (
    <ul className="tags" aria-label="Built with">
      {tools.map((item) => {
        const [, Logo, color] = logoFor(item);
        return (
          <li key={item}>
            <Logo aria-hidden="true" style={color && { color }} />
            {item}
          </li>
        );
      })}
    </ul>
  );
}
