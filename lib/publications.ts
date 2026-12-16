interface Publication {
  slug: string;
  title: string;
  topics: string[];
  type: string;
  date: string;
  author: string;
  abstract: string;
  file: string;
}

export const publications: Publication[] = [
  {
    slug: "misinformation-in-africa",
    title: "Countering Misinformation in Africa: Local Approaches to AI-Powered Challenges",
    topics: ["AI & Tech"],
    type: "White Paper",
    date: "2025",
    author: "Ethan Ward & Chimdi Igwe",
    abstract:
      "Examining how African communities and institutions are developing locally-grounded strategies to counter AI-powered misinformation, with policy recommendations for platform accountability and digital resilience.",
    file: "/publications/Countering%20Misinformation%20in%20Africa%3A%20Local%20Approaches%20to%20AI-Powered%20Challenges.pdf",
  },
  {
    slug: "usc-policy-lab-2025",
    title: "USC Policy Lab 2025: They Do Things Differently There",
    topics: ["Education"],
    type: "Presentation",
    date: "2025",
    author: "The Black Policy Institute",
    abstract:
      "A presentation delivered at the USC Policy Lab exploring divergent approaches to racial equity policy and what the UK can learn from international models of institutional change.",
    file: "/publications/Workshop%20Plan_%20%E2%80%9CThey%20Do%20Things%20Differently%20There%E2%80%9D.docx",
  },
  {
    slug: "touching-the-chair",
    title: "USC Policy Lab 2024: Touching the Chair",
    topics: ["Education"],
    type: "Presentation",
    date: "2024",
    author: "The Black Policy Institute",
    abstract:
      "A presentation delivered at the USC Policy Lab examining proximity to power — how Black-led organisations access, influence and sustain presence within policymaking institutions.",
    file: "/publications/TBPI%20Annenberg%20School%20for%20Communication%20Presentation%20notes%2018052024.docx",
  },
  {
    slug: "kitemark",
    title: "Kitemark",
    topics: ["Equity & Economics"],
    type: "Report",
    date: "2024",
    author: "The Black Policy Institute",
    abstract:
      "In collaboration with CoCo Collective, this report establishes a kitemark framework for evaluating authentic representation and inclusion practices within creative and cultural organisations.",
    file: "/publications/TBPI%20CoCo%20Collective%20Kitemark%20Research%20Report%202024%20(1).pdf",
  },
  {
    slug: "equitable-policies",
    title: "Shaping Equitable and Just Policies",
    topics: ["Media", "Policy"],
    type: "Report",
    date: "2024",
    author: "Mike Gage",
    abstract:
      "An examination of the frameworks and mechanisms needed to design and implement policies that deliver equitable and just outcomes for Black and minoritised communities in the UK.",
    file: "/publications/Shaping%20Equitable%20and%20Just%20Policies.pdf",
  },
];
