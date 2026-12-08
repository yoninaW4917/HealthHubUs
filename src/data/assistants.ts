/**
 * The two HealthHubUs custom GPTs. Both run on ChatGPT; this site only links
 * to them. To change a destination, edit `url` below.
 */

export type AssistantId = "neurorisk" | "mediquery";

export type Assistant = {
  id: AssistantId;
  index: string;
  name: string;
  subtitle: string;
  url: string;
  summary: string;
  intro: string;
  purpose: string[];
  examples: string[];
  limitations: string[];
};

export const assistants: Assistant[] = [
  {
    id: "neurorisk",
    index: "01",
    name: "NeuroRisk",
    subtitle: "Your Brain Health Screener",
    url: "https://chatgpt.com/g/g-67aec1427d8c8191a96986f5527d9398-tumor-detector-h2u",
    summary:
      "An AI-powered informational assistant designed to help you explore neurological health concerns and understand potential next steps.",
    intro:
      "Persistent headaches, vision changes, or other unusual symptoms can be hard to put into words. NeuroRisk walks through what you are noticing, one question at a time, so you arrive at a conversation with a clinician better prepared.",
    purpose: [
      "Organize neurological symptoms into a clear, structured picture",
      "Explain which patterns are commonly worth raising with a doctor",
      "Suggest questions to bring to a medical appointment",
    ],
    examples: [
      "My headaches have changed over the past month. What details should I keep track of?",
      "Which symptoms alongside blurred vision usually call for urgent care?",
      "How can I describe numbness or tingling clearly to my doctor?",
      "What should I ask at a neurology referral appointment?",
    ],
    limitations: [
      "It cannot detect, diagnose, predict, or rule out a brain tumor or any other neurological condition.",
      "It does not examine you, see imaging, or know your full medical history.",
      "A reassuring answer is not a reason to delay seeing a healthcare professional.",
    ],
  },
  {
    id: "mediquery",
    index: "02",
    name: "MediQuery",
    subtitle: "Your Everyday Health Guide",
    url: "https://chatgpt.com/g/g-680d805043388191b4e35771152e0655-mediquery-h2u",
    summary:
      "An AI-powered assistant designed to help you explore everyday health questions and better understand health information.",
    intro:
      "Not sure whether something calls for a walk-in visit, rest at home, or a call to your doctor? MediQuery offers conversational, plain-language guidance on everyday health concerns so you can decide on a sensible next step.",
    purpose: [
      "Explain common symptoms and health terms in plain language",
      "Outline the kinds of care options that typically fit a concern",
      "Help you prepare questions for a pharmacist, nurse line, or doctor",
    ],
    examples: [
      "I've had a sore throat for three days. What signs would mean I should see someone?",
      "What's the difference between a walk-in clinic and urgent care?",
      "What does this term on my lab report generally mean?",
      "How do I prepare for a first appointment with a new family doctor?",
    ],
    limitations: [
      "It provides general information, not a diagnosis or a treatment plan.",
      "It cannot assess how urgent your situation is with certainty.",
      "Always follow the advice of a qualified healthcare professional who knows your history.",
    ],
  },
];

export function getAssistant(id: AssistantId): Assistant {
  const a = assistants.find((x) => x.id === id);
  if (!a) throw new Error(`Unknown assistant: ${id}`);
  return a;
}
