import { useState } from "react";
import { PiFilmStripFill, PiHandTapFill, PiImagesFill } from "react-icons/pi";
import Carousel from "../carousel/Carousel";
import Film from "../film/Film";
import Tabs from "../tabs/Tabs";
import DemoShell from "./DemoShell";
import RealDemo from "./RealDemo";

// Everything there is to see of a product, in one box: tap through it, watch it,
// or flip through the pictures. Products without a demo start with the video.
export default function Stage({ slug, name, demo, title, highlight, note, film, slides, onPlay }) {
  const [open, setOpen] = useState(demo ? "try" : "watch");
  const [mood, setMood] = useState(demo?.steps[0].mood);
  const tabs = [
    demo && { id: "try", name: "Try it", icon: <PiHandTapFill aria-hidden="true" />, keep: true, view: <RealDemo slug={slug} name={name} demo={demo} onMood={setMood} /> },
    film && { id: "watch", name: "Watch it", icon: <PiFilmStripFill aria-hidden="true" />, view: <Film name={name} {...film} /> },
    slides && { id: "pictures", name: "Pictures", icon: <PiImagesFill aria-hidden="true" />, view: <Carousel slides={slides} name={name} eager /> },
  ].filter(Boolean);

  return (
    <DemoShell slug={slug} name={name} mood={open === "try" ? mood : "happy"} onPlay={onPlay} title={title} highlight={highlight} note={open === "try" ? `${note}, just tap along` : note}>
      <Tabs label={`Ways to see ${name}`} tabs={tabs} open={open} onOpen={setOpen} />
    </DemoShell>
  );
}
