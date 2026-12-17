export const reasons: Record<string, string> = {
  general: "General enquiry",
  research: "Policy and research",
  commission: "Commission a project",
  partner: "Partnership",
  programmes: "Programmes",
  ypag: "Young People’s Advisory Group application enquiry",
  fglp: "Future Global Leadership Programme application enquiry",
  events: "Events",
  press: "Media and press",
  speaking: "Speaking engagement",
};
export const recipient = (type: string) =>
  type === "press"
    ? "press@theblackpolicyinstitute.org"
    : "info@theblackpolicyinstitute.org";
