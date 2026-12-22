"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  FileText,
  MapPin,
  Menu,
  Palette,
  Plus,
  Search,
  Video,
  X,
} from "lucide-react";
import {
  days,
  meetings,
  news,
  people,
  projects,
  resources,
  tasks,
  today,
  week,
  type Task,
} from "./sample";

const pages = [
  "Overview",
  "My work",
  "Calendar",
  "Directory",
  "Resources",
  "Noticeboard",
] as const;
type Page = (typeof pages)[number];
type Detail = {
  title: string;
  label: string;
  body: string;
  download?: boolean;
};
type Panel = "New task" | "Search" | "Notifications" | "Menu" | Detail | null;
const resourceIcons = [BookOpen, Palette, FileText, FileText];
const dateLabel = (day: number) =>
  day === today ? "Today" : day === today + 1 ? "Tomorrow" : days[day];
const meetingDetail = (m: (typeof meetings)[number]) => ({
  ...m,
  label:
    days[m.day] +
    " " +
    week[m.day].date +
    " April · " +
    m.start +
    "–" +
    m.end +
    " · " +
    m.place,
});

function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="hub-modal"
      ref={dialog}
      aria-labelledby="panel-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div>
        <div className="hub-row">
          <h2 id="panel-title">{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export default function StaffHub() {
  const [page, setPage] = useState<Page>("Overview");
  const [panel, setPanel] = useState<Panel>(null);
  const [items, setItems] = useState(tasks);
  const [day, setDay] = useState(today);
  const [query, setQuery] = useState("");
  const [unread, setUnread] = useState(true);
  const [filter, setFilter] = useState("All");
  const go = (name: Page) => {
    setPanel(null);
    setPage(name);
    setFilter("All");
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const openSearch = () => {
    setQuery("");
    setPanel("Search");
  };
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const due = items.filter((t) => !t.done && t.day === today).length;
  const overview = page === "Overview";
  const schedule = meetings.filter((m) => m.day === (overview ? today : day));
  const results: Detail[] = [
    ...items.map((t) => ({
      ...t,
      label: "My work · " + t.project,
      body: t.done ? "Completed" : "Due " + days[t.day],
    })),
    ...meetings.map(meetingDetail),
    ...people,
    ...news,
    ...resources.map((r) => ({ ...r, download: true })),
  ].filter((r) =>
    (r.title + " " + r.label)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const nav = pages.slice(0, 5).map((name) => (
    <button
      key={name}
      aria-current={page === name ? "page" : undefined}
      onClick={() => go(name)}
    >
      {name}
    </button>
  ));
  function sectionHead(title: string, action: string, target: Page) {
    return (
      <div className="hub-row section-head">
        <h2>{title}</h2>
        <button
          className="more"
          onClick={() => go(target)}
          aria-label={action + " — " + target}
        >
          {action}
          <ArrowRight />
        </button>
      </div>
    );
  }
  function taskList(list: Task[]) {
    return list.length ? (
      list.map((task) => {
        const index = items.indexOf(task);
        return (
          <label
            key={index}
            className={"task" + (task.done ? " complete" : "")}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() =>
                setItems(
                  items.map((t) => (t === task ? { ...t, done: !t.done } : t)),
                )
              }
            />
            <span className="box">
              <Check />
            </span>
            <span className="task-name">
              <strong>{task.title}</strong>
              <small>{task.project}</small>
            </span>
            <span className={task.day === today ? "due now" : "due"}>
              <CalendarDays />
              {dateLabel(task.day)}
            </span>
          </label>
        );
      })
    ) : (
      <p className="empty">No tasks in this view.</p>
    );
  }
  function addTask(data: FormData) {
    const title = String(data.get("title")).trim();
    if (!title) return;
    setItems([
      {
        title,
        day: Number(data.get("day")),
        project: String(data.get("project")),
        done: false,
      },
      ...items,
    ]);
    setFilter("All");
    setPanel(null);
  }
  const newTask = (
    <button className="primary" onClick={() => setPanel("New task")}>
      <Plus />
      New task
    </button>
  );
  const agenda = schedule.length ? (
    schedule.map((m) => (
      <button
        key={m.title}
        className="meeting"
        onClick={() => setPanel(meetingDetail(m))}
      >
        <span className="hours">
          {m.start}
          <small>{m.end}</small>
        </span>
        <span className="event">
          <strong>{m.title}</strong>
          <small>
            {m.place === "Microsoft Teams" ? <Video /> : <MapPin />}
            {m.place}
          </small>
        </span>
        <ChevronRight />
      </button>
    ))
  ) : (
    <p className="empty">No meetings scheduled for {days[day]}.</p>
  );
  const links = resources.slice(0, overview ? 3 : undefined).map((r, i) => {
    const Icon = resourceIcons[i];
    return (
      <button
        key={r.title}
        className="resource"
        onClick={() => setPanel({ ...r, download: true })}
      >
        <Icon />
        {r.title}
        <ArrowUpRight />
      </button>
    );
  });
  const updates = news.slice(0, overview ? 2 : undefined).map((n) => (
    <button className="notice" key={n.title} onClick={() => setPanel(n)}>
      <span style={{ backgroundImage: "url(/images/" + n.image + ")" }} />
      <span>
        <small>{n.label}</small>
        <strong>{n.title}</strong>
      </span>
      <ChevronRight />
    </button>
  ));
  return (
    <div className="hub">
      <header className="mast">
        <div className="bound hub-row">
          <button
            className="logo"
            aria-label="TBPI Hub home"
            onClick={() => go("Overview")}
          />
          <nav aria-label="Staff">{nav}</nav>
          <div className="tools">
            <button
              className="icon"
              onClick={openSearch}
              aria-label="Search"
              title="Search (Ctrl or ⌘ K)"
            >
              <Search />
            </button>
            <button
              className="icon"
              aria-label="Notifications"
              onClick={() => {
                setPanel("Notifications");
                setUnread(false);
              }}
            >
              <Bell />
              {unread && <i />}
            </button>
            <button
              className="profile"
              aria-label="My profile"
              onClick={() => setPanel(people[0])}
            >
              <span className="avatar" />
              <ChevronDown />
            </button>
            <button
              className="icon menu"
              aria-label="Menu"
              onClick={() => setPanel("Menu")}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {overview ? (
        <>
          <section className="welcome">
            <div className="bound">
              <div className="hero-copy">
                <div className="eyebrow">Tuesday, 14 April 2026</div>
                <h1>
                  Good morning, <em>Michael.</em>
                </h1>
                <p aria-live="polite">
                  You have{" "}
                  <b>
                    {due} {due === 1 ? "task" : "tasks"} due
                  </b>{" "}
                  and <b>{schedule.length} meetings</b> today.
                </p>
                {newTask}
              </div>
              <div className="collage" aria-hidden="true" />
            </div>
          </section>
          <div className="bound columns">
            <section>
              {sectionHead("My tasks", "View all", "My work")}
              {taskList(items.slice(0, 4))}
            </section>
            <section>
              {sectionHead("Today’s schedule", "Calendar", "Calendar")}
              {agenda}
            </section>
            <section>
              {sectionHead("Noticeboard", "View all", "Noticeboard")}
              {updates}
            </section>
            <section>
              {sectionHead("Quick links", "Resources", "Resources")}
              {links}
            </section>
          </div>
        </>
      ) : (
        <div className="bound sub">
          <div className="eyebrow">TBPI staff hub</div>
          <div className="hub-row">
            <h1>
              {page}
              <em>.</em>
            </h1>
            {page === "My work" && newTask}
          </div>
          {page === "My work" && (
            <>
              <div className="tabs">
                {["All", "Open", "Completed"].map((f) => (
                  <button
                    key={f}
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              {taskList(
                items.filter(
                  (t) =>
                    filter === "All" || t.done === (filter === "Completed"),
                ),
              )}
            </>
          )}
          {page === "Calendar" && (
            <>
              <h2>13–19 April 2026</h2>
              <div className="tabs week">
                {week.map(({ date, name }, i) => (
                  <button
                    key={date}
                    aria-pressed={i === day}
                    onClick={() => setDay(i)}
                  >
                    {name.slice(0, 3)}
                    <strong>{date}</strong>
                  </button>
                ))}
              </div>
              {agenda}
            </>
          )}
          {page === "Directory" &&
            people.map((p) => (
              <button
                className="notice person"
                key={p.title}
                onClick={() => setPanel(p)}
              >
                <span
                  style={{
                    backgroundImage: "url(/images/team/" + p.image + ".jpeg)",
                  }}
                />
                <span>
                  <strong>{p.title}</strong>
                  <small>{p.label}</small>
                </span>
                <ChevronRight />
              </button>
            ))}
          {page === "Resources" && links}
          {page === "Noticeboard" && updates}
        </div>
      )}
      <footer className="bound hub-row">
        <span>TBPI Staff Hub</span>
        <span>Design preview · Sample data</span>
      </footer>
      {panel && (
        <Modal
          key={typeof panel === "string" ? panel : panel.title}
          title={typeof panel === "string" ? panel : panel.title}
          close={() => setPanel(null)}
        >
          {typeof panel === "object" && (
            <>
              <small>{panel.label}</small>
              <p>{panel.body}</p>
              {panel.download && (
                <a
                  className="primary"
                  download={panel.title + ".txt"}
                  href={
                    "data:text/plain;charset=utf-8," +
                    encodeURIComponent(panel.title + "\n\n" + panel.body)
                  }
                >
                  <Download />
                  Download text
                </a>
              )}
            </>
          )}
          {panel === "Menu" && (
            <nav aria-label="Mobile staff">
              {nav}
              <button onClick={() => go("Noticeboard")}>Noticeboard</button>
            </nav>
          )}
          {panel === "Notifications" &&
            news.slice(0, 2).map((n) => (
              <button
                className="result"
                key={n.title}
                onClick={() => setPanel(n)}
              >
                {n.title}
                <small>{n.label}</small>
              </button>
            ))}
          {panel === "Search" && (
            <>
              <input
                autoFocus
                aria-label="Search the staff hub"
                placeholder="Search the staff hub…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {results.map((r) => (
                <button
                  className="result"
                  key={r.title + r.label + results.indexOf(r)}
                  onClick={() => setPanel(r)}
                >
                  {r.title}
                  <small>{r.label}</small>
                </button>
              ))}
              {!results.length && <p>No matches. Try a different search.</p>}
            </>
          )}
          {panel === "New task" && (
            <form action={addTask}>
              <label>
                Task name
                <input
                  name="title"
                  autoFocus
                  required
                  maxLength={100}
                  pattern=".*\S.*"
                  placeholder="What needs doing?"
                />
              </label>
              <label>
                Project
                <select name="project">
                  {projects.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label>
                Due date
                <select name="day" defaultValue={today}>
                  {week.map(
                    (d, i) =>
                      i >= today && (
                        <option key={i} value={i}>
                          {d.name} {d.date} April
                        </option>
                      ),
                  )}
                </select>
              </label>
              <small>Preview only. Changes reset on refresh.</small>
              <button className="primary">
                Add task
                <Plus />
              </button>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
