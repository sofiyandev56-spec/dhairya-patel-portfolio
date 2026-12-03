export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short label used when the image can be switched between (e.g. tabs). */
  label?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  overview: string;
  impact: string;
  facts: { label: string; value: string }[];
  technologies: string[];
  github?: string;
  demo?: string;
  repoPrivate?: boolean;
  /** Set for hackathon work: shown as an eyebrow above the title. */
  hackathon?: string;
  /** Concrete capabilities, rendered as a list when present. */
  features?: string[];
  /** Real screenshots of the running product. */
  images?: ProjectImage[];
  /** A wide detail crop shown beneath the screenshots, with its caption. */
  highlight?: ProjectImage & { caption: string };
  visualType: "oil-grader" | "sih" | "certificate";

}

export const projects: Project[] = [
  {
    id: "oil-grader",
    number: "01",
    title: "OIL GRADER",
    category: "IoT / ESP32 / Team Project",
    tagline: "Used cooking oil, graded in 30 seconds",
    overview:
      "A collector for used cooking oil. Pour it through the funnel and in about 30 seconds an ESP32 checks its temperature, darkness, water and thickness, then shows a green, yellow or red grade and credits points per litre to an RFID card. In progress.",
    impact:
      "Gives street vendors and households a cheap answer, read by colour alone, to whether oil is safe to use again, and a reason not to pour it down the drain: points for every litre, and graded oil ready for collectors. Built to cost under ₹5,000; due December 2026 as a Design Thinking and Innovation team project.",
    facts: [
      { label: "Role", value: "Team member" },
      { label: "Type", value: "DT&I project" },
      { label: "Status", value: "In progress" },
    ],
    technologies: ["ESP32", "Arduino", "Internet of Things", "Sensors", "RFID"],
    features: [
      "Takes only cooled oil, below 40°C, checked by a waterproof temperature probe",
      "Finds water by conductivity between two steel electrodes",
      "Scores darkness with a colour sensor, and thickness by timing the flow past two IR sensors",
      "Shows the grade on green, yellow and red lights and a small screen",
      "Logs litres and points to an RFID card, and alerts the collector over Wi-Fi",
    ],
    images: [
      {
        src: "/images/oil-grader/blueprint.jpg",
        alt: "Blueprint drawing of Oil Grader: a funnel on a collector box with grade lights, a screen and an RFID card",
        width: 1600,
        height: 900,
        label: "Blueprint",
      },
    ],
    highlight: {
      src: "/images/oil-grader/how-it-connects.jpg",
      alt: "Diagram: a temperature probe, colour sensor, steel electrodes, two IR flow sensors, a level sensor and an RFID reader feed an ESP32, which drives an OLED screen, grade lights and a buzzer, a pump relay and a Wi-Fi alert",
      width: 1600,
      height: 900,
      caption:
        "How it connects: six sensors feed the ESP32, which grades the oil and drives the screen, the grade lights, the pump and a Wi-Fi alert to the collector.",
    },
    visualType: "oil-grader",
  },
  {
    id: "sih-2026",
    number: "02",
    title: "VAJRA",
    category: "Hackathon / Agentic AI / Team Project",
    tagline: "On-premise AI for confidential industrial work",
    hackathon: "SIH 2026 · Top 80",
    overview:
      "Our Smart India Hackathon 2026 project: a sovereign, on-premise agentic AI workbench that uses open-weight multimodal language models for confidential industrial work.",
    impact:
      "Industrial teams hold schematics, operational logs and other sensitive data that cannot safely go to third-party cloud APIs. VAJRA is designed to keep the models and the data inside the organisation's own infrastructure. Selected among the Top 80 in the hackathon.",
    facts: [
      { label: "Event", value: "SIH 2026" },
      { label: "Role", value: "Team member" },
      { label: "Result", value: "Top 80" },
    ],
    technologies: ["Agentic AI", "Multimodal LLMs", "Open-weight models", "On-premise"],
    features: [
      "Runs on premises, so sensitive data stays on internal networks",
      "Uses open-weight multimodal models, without vendor lock-in",
      "Coordinates multi-step reasoning and tool-assisted analysis",
      "Built around data privacy and confidentiality",
    ],
    images: [{ src: "/images/sih-2026.jpg", alt: "Title card: VAJRA, Top 80, Smart India Hackathon 2026", width: 1600, height: 900 }],
    visualType: "sih",
  },
  {
    id: "g3q",
    number: "03",
    title: "G3Q 3.0",
    category: "Certificate / Quiz",
    tagline: "Gujarat Gyan Guru Quiz",
    overview:
      "Certificate of participation in the College/University category of the online weekly quiz in Gujarat Gyan Guru Quiz (G3Q) 3.0, organised by the Education Department, Government of Gujarat.",
    impact: "Week 3 of the quiz, held on 7 October 2026.",
    facts: [
      { label: "Week", value: "3" },
      { label: "Date", value: "7 Oct 2026" },
    ],
    technologies: ["Quiz", "Certificate"],
    images: [{ src: "/images/g3q-certificate.jpg", alt: "Dhairya Patel's G3Q 3.0 certificate of participation", width: 1600, height: 1131 }],
    visualType: "certificate",
  },
];
