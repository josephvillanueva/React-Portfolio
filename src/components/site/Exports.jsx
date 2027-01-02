import { PiCalculatorFill, PiChartBarFill, PiFileCsvFill, PiFilePdfFill, PiFileTextFill, PiMicrosoftExcelLogoFill, PiTableFill } from "react-icons/pi";
import { SiGooglesheets, SiPandas } from "react-icons/si";

// Brand colors follow TechList: no color means the text color, so it stays visible in dark mode.
const ICONS = {
  Excel: [PiMicrosoftExcelLogoFill, "#1f9d5c"],
  CSV: [PiFileCsvFill, "#3b82c4"],
  PDF: [PiFilePdfFill, "#d9534a"],
  JSON: [PiFileTextFill, "#b7791f"],
  "JSON backup": [PiFileTextFill, "#b7791f"],
  "Google Sheets": [SiGooglesheets, "#2ba24c"],
  "Power BI": [PiChartBarFill, "#d4a106"],
  Tableau: [PiTableFill, "#4f7be0"],
  pandas: [SiPandas],
  "Accounting tools": [PiCalculatorFill, "#8b6fd6"],
};

const Row = ({ name, items }) => (
  <div>
    <h3>{name}</h3>
    <ul>
      {items.map((item) => {
        const [Icon, color] = ICONS[item];
        return <li key={item}><Icon aria-hidden="true" style={{ color }} />{item}</li>;
      })}
    </ul>
  </div>
);

// The files someone can take out of a product, and the tools that read them.
export default function Exports({ title, text, formats, tools, note }) {
  return (
    <section className="exports">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div>
        <Row name="Download it as" items={formats} />
        <Row name="Then use it in" items={tools} />
        <p className="exports_note">{note}</p>
      </div>
    </section>
  );
}
