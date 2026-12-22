// Fixed example week for a reproducible preview. All activity is fictional.
export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
export const today = 1;
export const week = days.map((name, i) => ({ name, date: i + 13 }));
export type Task = {
  title: string;
  project: string;
  day: number;
  done: boolean;
};
export const projects = [
  "Research & policy",
  "Programmes",
  "Communications",
  "Operations",
  "Partnerships",
];
export const tasks: Task[] = [
  {
    title: "Review the AI policy briefing",
    project: projects[0],
    day: 1,
    done: false,
  },
  {
    title: "Finalise the YPAG session agenda",
    project: projects[1],
    day: 1,
    done: false,
  },
  {
    title: "Approve the Policy Pulse newsletter",
    project: projects[2],
    day: 1,
    done: false,
  },
  {
    title: "Update the quarterly delivery plan",
    project: projects[3],
    day: 2,
    done: false,
  },
  {
    title: "Prepare university partnership notes",
    project: projects[4],
    day: 3,
    done: false,
  },
  {
    title: "Share the monthly research digest",
    project: projects[0],
    day: 0,
    done: true,
  },
];
export const meetings = [
  {
    title: "Team planning",
    start: "09:30",
    end: "10:00",
    place: "Microsoft Teams",
    day: 0,
    body: "Set priorities and assign leads for this week.",
  },
  {
    title: "Leadership check-in",
    start: "09:30",
    end: "10:00",
    place: "Microsoft Teams",
    day: 1,
    body: "Review the quarterly plan and confirm which decisions need the leadership team's input.",
  },
  {
    title: "Research & policy roundtable",
    start: "11:00",
    end: "12:00",
    place: "Meeting room 2",
    day: 1,
    body: "Compare the draft briefing with community feedback and agree on the final recommendations.",
  },
  {
    title: "YPAG planning session",
    start: "14:00",
    end: "15:00",
    place: "Microsoft Teams",
    day: 1,
    body: "Review workshop activities with the programme leads and agree on a facilitator.",
  },
  {
    title: "Editorial review",
    start: "10:00",
    end: "10:45",
    place: "Microsoft Teams",
    day: 2,
    body: "Check sources, captions and publication dates for Policy Pulse.",
  },
  {
    title: "University partnerships",
    start: "13:30",
    end: "14:00",
    place: "Meeting room 2",
    day: 3,
    body: "Outline the autumn workshop programme and discuss guest speakers.",
  },
  {
    title: "Weekly wrap-up",
    start: "15:00",
    end: "15:30",
    place: "Microsoft Teams",
    day: 4,
    body: "Share progress across teams and flag any decisions for next week.",
  },
];
export const people = [
  {
    title: "Mike Gage",
    label: "Chief Operating Officer",
    image: "mikegage",
    body: "Operations, programme delivery and partnerships.",
  },
  {
    title: "Brian Channer",
    label: "CEO & Founder",
    image: "brianchanner",
    body: "Strategy, policy development and institutional partnerships.",
  },
  {
    title: "Valerie Bossman-Quarshie",
    label: "Co-Founder",
    image: "valeriebossmanquarshie",
    body: "Governance, public leadership and community advocacy.",
  },
];
export const news = [
  {
    title: "Coded Out is ready to share",
    label: "Communications · 14 April",
    image: "editorial/media.webp",
    body: "Our three-part series explores how AI affects Black Londoners. When sharing an episode, include its show notes so colleagues and listeners can follow the evidence.",
  },
  {
    title: "Help shape the next YPAG workshop",
    label: "Programmes · 13 April",
    image: "editorial/programmes.webp",
    body: "The Young People’s Advisory Group is planning a workshop on influencing local policy. Bring a question from your work to the planning session on Tuesday.",
  },
  {
    title: "New policy briefing template",
    label: "Research & policy · 10 April",
    image: "home/collage.webp",
    body: "Use the new outline in Resources for your next briefing. Start with the decision you want the reader to make and identify who can act on each recommendation.",
  },
];
export const resources = [
  {
    title: "Staff handbook",
    label: "Getting started",
    body: "Start each week by reviewing your tasks and calendar. Check the staff noticeboard for changes and use the directory to find the right colleague for a question.",
  },
  {
    title: "Templates & brand assets",
    label: "Communications",
    body: "Use DM Serif Display for headings and Inter for body text. The Institute’s brand colours are orange (#E8581A), black (#0A0A0A) and warm white (#F7F5F2).",
  },
  {
    title: "Policy briefing template",
    label: "Research & policy",
    body: "Decision sought\nState the action and who should take it.\n\nEvidence\nSummarise the findings, sources and limitations.\n\nCommunity perspectives\nDescribe who contributed and how their views shaped the recommendations.\n\nNext steps\nName the owner, deadline and measure of success.",
  },
  {
    title: "Meeting notes template",
    label: "Operations",
    body: "Meeting name and date\n\nParticipants and apologies\n\nDecisions and rationale\n\nActions, owners and due dates\n\nNext meeting",
  },
];
