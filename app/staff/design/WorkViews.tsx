"use client";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Video,
} from "lucide-react";
import { people } from "./sample";
import {
  byDue,
  byTime,
  display,
  progress,
  shift,
  weekOf,
  type Meeting,
  type Project,
  type Task,
  type Workspace,
} from "./workspace";

export function ProjectCards({
  projects,
  data,
  open,
}: {
  projects: Project[];
  data: Workspace;
  open: (p: Project) => void;
}) {
  return (
    <div className="portfolio">
      {projects.map((p) => {
        const stats = progress(data.tasks.filter((t) => t.project === p.id));
        const lead = people.find((person) => person.title === p.owner);
        const meetings = data.meetings.filter((m) => m.project === p.id).length;
        return (
          <button key={p.id} className="project-card" onClick={() => open(p)}>
            <span className="hub-row">
              <span className="stage" data-state={p.stage}>
                {p.stage}
              </span>
              <ArrowUpRight />
            </span>
            <span className="card-title">{p.title}</span>
            <span className="lead-name">
              {lead && (
                <span
                  className="avatar"
                  style={{
                    backgroundImage:
                      "url(/images/team/" + lead.image + ".jpeg)",
                  }}
                />
              )}
              {p.owner}
            </span>
            <span className="hub-row">
              <small>
                {stats.done} of {stats.total} tasks complete
              </small>
              <b>{stats.percent}%</b>
            </span>
            <progress
              value={stats.percent}
              max="100"
              aria-label="Task completion"
            />
            <span className="hub-row">
              <small>
                <CalendarDays />
                {display(p.date, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </small>
              <small>
                {meetings} meeting{meetings === 1 ? "" : "s"}
              </small>
            </span>
          </button>
        );
      })}
    </div>
  );
}
export function TaskList({
  tasks,
  data,
  today,
  edit,
  toggle,
}: {
  tasks: Task[];
  data: Workspace;
  today: string;
  edit: (t: Task) => void;
  toggle: (t: Task) => void;
}) {
  return tasks.length ? (
    tasks
      .slice()
      .sort(byDue)
      .map((t) => {
        const project = data.projects.find((p) => p.id === t.project);
        const label =
          t.date === today
            ? "Today"
            : t.date === shift(today, 1)
              ? "Tomorrow"
              : display(
                  t.date,
                  t.date.slice(0, 4) === today.slice(0, 4)
                    ? undefined
                    : { day: "numeric", month: "short", year: "numeric" },
                );
        return (
          <div key={t.id} className={"task" + (t.done ? " complete" : "")}>
            <label className="tick">
              <input
                type="checkbox"
                aria-label={"Complete " + t.title}
                checked={t.done}
                onChange={() => toggle(t)}
              />
              <span className="box">
                <Check />
              </span>
            </label>
            <button className="task-body" onClick={() => edit(t)}>
              <span className="task-name">
                <strong>{t.title}</strong>
                <small>
                  {[
                    project?.title || "No project",
                    t.owner === people[0].title ? "" : t.owner,
                    t.priority === "Normal" ? "" : t.priority + " priority",
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
              </span>
              <span className={t.date <= today ? "due now" : "due"}>
                <CalendarDays />
                {t.date < today && !t.done ? "Overdue · " : ""}
                {label}
              </span>
            </button>
          </div>
        );
      })
  ) : (
    <p className="empty">No tasks in this view.</p>
  );
}
export function Agenda({
  meetings,
  open,
  dates = false,
}: {
  meetings: Meeting[];
  open: (m: Meeting) => void;
  dates?: boolean;
}) {
  return meetings.length ? (
    meetings
      .slice()
      .sort(byTime)
      .map((m) => (
        <button key={m.id} className="meeting" onClick={() => open(m)}>
          <span className="hours">
            {m.start}
            <small>{m.end}</small>
          </span>
          <span className="event">
            <strong>{m.title}</strong>
            <small>
              {/teams|zoom|online|google meet/i.test(m.place) ? (
                <Video />
              ) : (
                <MapPin />
              )}
              {dates && display(m.date) + " · "}
              {m.place || "Location to be confirmed"}
            </small>
          </span>
          <ChevronRight />
        </button>
      ))
  ) : (
    <p className="empty">No meetings scheduled.</p>
  );
}
export function WeekPicker({
  day,
  today,
  setDay,
  data,
}: {
  day: string;
  today: string;
  setDay: (day: string) => void;
  data: Workspace;
}) {
  const week = weekOf(day);
  return (
    <>
      <div className="hub-row cal-controls">
        <h2>{display(day, { month: "long", year: "numeric" })}</h2>
        <div className="inline-buttons">
          <button
            className="icon"
            aria-label="Previous week"
            onClick={() => setDay(shift(day, -7))}
          >
            <ChevronLeft />
          </button>
          <button onClick={() => setDay(today)}>Today</button>
          <button
            className="icon"
            aria-label="Next week"
            onClick={() => setDay(shift(day, 7))}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="tabs week">
        {week.map((date) => {
          const count = data.meetings.filter((m) => m.date === date).length;
          const tasks = data.tasks.filter(
            (t) => !t.done && t.date === date,
          ).length;
          return (
            <button
              key={date}
              aria-pressed={date === day}
              aria-label={
                display(date, { dateStyle: "full" }) +
                ", " +
                count +
                " meetings, " +
                tasks +
                " open tasks"
              }
              onClick={() => setDay(date)}
            >
              {display(date, { weekday: "short" })}
              <strong>{Number(date.slice(-2))}</strong>
              <span className="markers">
                {count > 0 && <i />}
                {tasks > 0 && <i className="task-dot" />}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
