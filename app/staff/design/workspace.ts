import { z } from "zod";

const fields = {
  id: z.string().min(1),
  title: z.string().trim().min(1).max(120),
  date: z.iso.date(),
  notes: z.string(),
};
export const stages = ["Active", "On hold", "Completed"] as const;
export const priorities = ["Normal", "High", "Low"] as const;
const projectSchema = z.object({
  ...fields,
  kind: z.literal("project"),
  owner: z.string(),
  stage: z.enum(stages),
});
const taskSchema = z.object({
  ...fields,
  kind: z.literal("task"),
  owner: z.string(),
  project: z.string(),
  meeting: z.string(),
  priority: z.enum(priorities),
  done: z.boolean(),
});
const meetingSchema = z
  .object({
    ...fields,
    kind: z.literal("meeting"),
    project: z.string(),
    agenda: z.string(),
    attendees: z.array(z.string()),
    place: z.string(),
    start: z.iso.time({ precision: -1 }),
    end: z.iso.time({ precision: -1 }),
  })
  .refine((m) => m.start < m.end);
export const workspaceSchema = z.object({
  projects: z.array(projectSchema),
  tasks: z.array(taskSchema),
  meetings: z.array(meetingSchema),
});
export type Workspace = z.infer<typeof workspaceSchema>;
export type Project = Workspace["projects"][number];
export type Task = Workspace["tasks"][number];
export type Meeting = Workspace["meetings"][number];
export type Item = Project | Task | Meeting;

// Local calendar dates. UTC arithmetic avoids daylight-saving shifts between days.
export function localDate(now = new Date()) {
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}
export function shift(date: string, days: number) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export function weekOf(day: string) {
  const offset = (new Date(day).getUTCDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => shift(day, i - offset));
}
export function display(
  date: string,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" },
) {
  return new Date(date).toLocaleDateString("en-GB", {
    ...options,
    timeZone: "UTC",
  });
}
export const byDate = (a: Item, b: Item) => a.date.localeCompare(b.date);
export const byTime = (a: Meeting, b: Meeting) =>
  byDate(a, b) || a.start.localeCompare(b.start);
export const byDue = (a: Task, b: Task) =>
  Number(a.done) - Number(b.done) ||
  byDate(a, b) ||
  Number(b.priority === "High") - Number(a.priority === "High");
export function progress(tasks: Task[]) {
  const done = tasks.filter((t) => t.done).length;
  return {
    done,
    total: tasks.length,
    percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
  };
}
function replace<T extends Item>(items: T[], row: T) {
  return items.some((i) => i.id === row.id)
    ? items.map((i) => (i.id === row.id ? row : i))
    : [row, ...items];
}
export function save(w: Workspace, row: Item): Workspace {
  if (row.kind === "project")
    return { ...w, projects: replace(w.projects, row) };
  if (row.kind === "meeting")
    return {
      ...w,
      meetings: replace(w.meetings, row),
      tasks: w.tasks.map((t) =>
        t.meeting === row.id ? { ...t, project: row.project } : t,
      ),
    };
  const meeting = w.meetings.find((m) => m.id === row.meeting);
  return {
    ...w,
    tasks: replace(w.tasks, {
      ...row,
      meeting: meeting?.project === row.project ? row.meeting : "",
    }),
  };
}
// Removing a parent never destroys its child records.
export function remove(w: Workspace, row: Item): Workspace {
  if (row.kind === "project")
    return {
      projects: w.projects.filter((p) => p.id !== row.id),
      meetings: w.meetings.map((m) =>
        m.project === row.id ? { ...m, project: "" } : m,
      ),
      tasks: w.tasks.map((t) =>
        t.project === row.id ? { ...t, project: "" } : t,
      ),
    };
  if (row.kind === "meeting")
    return {
      ...w,
      meetings: w.meetings.filter((m) => m.id !== row.id),
      tasks: w.tasks.map((t) =>
        t.meeting === row.id ? { ...t, meeting: "" } : t,
      ),
    };
  return { ...w, tasks: w.tasks.filter((t) => t.id !== row.id) };
}
