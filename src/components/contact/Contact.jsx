import React, { useRef, useState } from "react";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { FaSms } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import SectionHeader from "../sectionHeader/SectionHeader";

const OPTIONS = [
  { Icon: MdOutlineEmail, label: "Email me", value: "josephgvillanueva24@gmail.com", href: "mailto:josephgvillanueva24@gmail.com" },
  { Icon: RiMessengerLine, label: "Message me on Messenger", value: "Joseph G. Villanueva", href: "https://m.me/bracezz/", external: true },
  { Icon: FaSms, label: "Text me", value: "+63 917 527 0524", href: "sms:+639175270524" },
];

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
      <SectionHeader
        eyebrow="Get in touch"
        title="Contact"
        lead="Open to Product Owner conversations."
      />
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
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p
            className={`contact_status contact_status-${status}`}
            role="status"
          >
            {status === "blank" && "Add your name, email and a message first."}
            {status === "sent" && "Thanks, your message was sent."}
            {status === "error" &&
              "Something went wrong. Your message is still here; try again or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
