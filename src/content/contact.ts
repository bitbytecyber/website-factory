/** Contact page copy and form options. */

export const contactContent = {
  hero: {
    eyebrow: "Contact",
    title: "Tell us about the work.",
    lead: "Describe the process or product you have in mind. A senior engineer reads every enquiry and replies with next steps — or an honest note if we are not the right fit.",
  },
  expectations: {
    label: "What happens next",
    steps: [
      "We read your message and reply within two working days.",
      "If there is a fit, we book a 45-minute call to understand the problem.",
      "You receive a short written proposal with scope options.",
    ],
  },
  form: {
    budgetOptions: [
      { value: "discovery", label: "Discovery sprint" },
      { value: "build", label: "Defined build" },
      { value: "embedded", label: "Ongoing / embedded team" },
      { value: "unsure", label: "Not sure yet" },
    ],
    submitLabel: "Send enquiry",
    successTitle: "Thank you — your message is on its way.",
    successBody: "We will reply to the address you provided within two working days.",
    errorBody: "Something went wrong while sending your message. Please try again, or email us directly.",
  },
} as const;
