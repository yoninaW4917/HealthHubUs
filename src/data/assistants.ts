/**
 * The two HealthHubUs custom GPTs. Both run on ChatGPT; this site only links
 * to them. To change a destination, edit `url` below (and the matching entry in
 * scripts/verify-export.mjs).
 */

export type AssistantId = "neurorisk" | "mediquery";

export type Assistant = {
  id: AssistantId;
  name: string;
  /** What the assistant is for, in a few words. Shown under the name. */
  focus: string;
  /** One sentence: what you can do with it. */
  description: string;
  /** Typical topics, shown as a short list on the tool card. */
  topics: string[];
  /** Example questions, shown on request. */
  examples: string[];
  /** What it cannot do, shown on request. */
  limitations: string[];
  url: string;
};

export const assistants: Assistant[] = [
  {
    id: "neurorisk",
    name: "NeuroRisk",
    focus: "Neurological health questions",
    description: "Explore neurological concerns, organize your symptoms, and prepare questions for your doctor.",
    topics: ["Headaches and migraines", "Numbness, dizziness or vision changes", "Preparing for an appointment"],
    url: "https://chatgpt.com/g/g-67aec1427d8c8191a96986f5527d9398-tumor-detector-h2u",
    examples: [
      "My headaches have changed over the past month. What details should I keep track of?",
      "How can I describe numbness or tingling clearly to my doctor?",
      "What should I ask at a neurology referral appointment?",
    ],
    limitations: [
      "It cannot detect, diagnose, predict, or rule out a brain tumor or any other condition.",
      "It does not examine you, see imaging, or know your medical history.",
      "A reassuring answer is not a reason to delay seeing a healthcare professional.",
    ],
  },
  {
    id: "mediquery",
    name: "MediQuery",
    focus: "Everyday health questions",
    description: "Understand common health concerns, medical terms, and your options for care.",
    topics: ["Common symptoms and concerns", "Medical terms and lab reports", "Choosing where to get care"],
    url: "https://chatgpt.com/g/g-680d805043388191b4e35771152e0655-mediquery-h2u",
    examples: [
      "I've had a sore throat for three days. What signs would mean I should see someone?",
      "What's the difference between a walk-in clinic and urgent care?",
      "What does this term on my lab report generally mean?",
    ],
    limitations: [
      "It gives general information, not a diagnosis or treatment plan.",
      "It cannot judge how urgent your situation is with certainty.",
      "Follow the advice of a healthcare professional who knows your history.",
    ],
  },
];
