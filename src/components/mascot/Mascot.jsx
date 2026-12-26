import React, { useRef } from "react";
import { useInView } from "framer-motion";
import "./mascot.css";
import SAPI from "../../assets/mascots/sapi.webp";
import BANTAY from "../../assets/mascots/bantay.svg";
import BAYAD from "../../assets/mascots/bayad.svg";
import GALAW from "../../assets/mascots/galaw.webp";
import KAIN from "../../assets/mascots/kain-everyone.svg";

const mascots = {
  sapi: { src: SAPI, alt: "Sapi's mascot, a smiling ghost shaped like a computer mouse" },
  bantay: { src: BANTAY, alt: "Bantay's mascot, a black and white dog face" },
  bayad: { src: BAYAD, alt: "Bayad's mascot, an excited stack of banknotes with wings" },
  galaw: { src: GALAW, alt: "Galaw's workout buddy jumping for joy" },
  kain: { src: KAIN, alt: "Kain @everyone's mascot, a smiling hen" },
};

// Sits at the bottom left of a project's picture. The parent needs
// position: relative. It hops when it comes into view and on hover.
const Mascot = ({ name }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const mascot = mascots[name];
  if (!mascot) return null;
  return (
    <img
      ref={ref}
      className={`mascot mascot-${name}${inView ? " is-seen" : ""}`}
      src={mascot.src}
      alt={mascot.alt}
    />
  );
};

export default Mascot;
