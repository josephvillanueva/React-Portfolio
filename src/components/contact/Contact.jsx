import React, { useRef, useState } from "react";
import "./contact.css";
import { PiChatCircleText, PiEnvelopeSimple, PiMessengerLogo } from "react-icons/pi";
import Mascot from "../mascot/Mascot";
import emailjs from "@emailjs/browser";

const OPTIONS = [
  { Icon: PiEnvelopeSimple, label: "Email me", value: "josephgvillanueva24@gmail.com", href: "mailto:josephgvillanueva24@gmail.com" },
  { Icon: PiMessengerLogo, label: "Message me on Messenger", value: "Joseph G. Villanueva", href: "https://m.me/bracezz/", external: true },
  { Icon: PiChatCircleText, label: "Text me", value: "+63 917 527 0524", href: "sms:+639175270524" },
];

// The ink bottle reacts to how the message is going.
const MOOD = { idle: "happy", sending: "thinking", sent: "cheer", error: "oops", blank: "surprised" };

function Contact() {
  const form = useRef();
  // idle | sending | sent | error | blank. The form only clears on success, so a failed
  // send never throws away what the visitor typed.
  const [status, setStatus] = useState("idle");

  const sendEmail = (e) => {
    e.preventDefault();
    // "required" accepts spaces, so check for real text too.
    const blank = [...form.current.querySelectorAll("[required]")].find((field) => !field.value.trim());
    if (blank) {
      setStatus("blank");
      blank.focus();
      return;
    }
    setStatus("sending");

    emailjs
      .sendForm("service_gala3gf", "template_26339xl", form.current, {
        publicKey: "Ks9sFr6A4mNkGbrP_",
      })
      .then(() => {
        form.current.reset();
        setStatus("sent");
      })
      .catch((error) => {
        console.error("Failed to send message:", error);
        setStatus("error");
      });
  };

  return (
    <section id="contact">
      <div className="container contact_container">
        <ul className="contact_options">
          {OPTIONS.map(({ Icon, label, value, href, external }) => (
            <li key={label}>
              <a
                className="contact_option"
                href={href}
                {...(external && { target: "_blank", rel: "noreferrer" })}
              >
                <Icon className="contact_option_icon" aria-hidden="true" />
                <span>
                  <span className="contact_option_label">{label}</span>
                  <span className="contact_option_value">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <form ref={form} onSubmit={sendEmail} className="contact_form">
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            aria-label="Your full name"
            autoComplete="name"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            aria-label="Your email"
            autoComplete="email"
            required
          />
          <textarea
            name="message"
            cols="30"
            rows="6"
            placeholder="Your message"
            aria-label="Your message"
            required
          ></textarea>
          <div className="contact_send">
            <Mascot of="inkwell" mood={MOOD[status]} size="5.5rem" />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </div>
          <p
            className={`contact_status contact_status-${status}`}
            role="status"
          >
            {status === "blank" && "Add your name, email and a message first"}
            {status === "sent" && "Got it, thanks for the message"}
            {status === "error" &&
              "Something went wrong but your message is still here, try again or just email me"}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
