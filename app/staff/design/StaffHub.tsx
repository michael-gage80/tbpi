"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  ArrowLeft,
  Pencil,
  ChevronDown,
  ChevronRight,
  Download,
  FileText,
  Menu,
  Palette,
  Plus,
  Search,
  X,
} from "lucide-react";
import { news, people, resources, example } from "./sample";
import {
  byDue,
  display,
  progress,
  remove,
  save,
  shift,
  type Project,
  type Task,
  type Meeting,
  type Item,
} from "./workspace";
import { useWorkspace } from "./useWorkspace";
import { draft, Editor } from "./Editor";
import { Agenda, TaskList, ProjectCards, WeekPicker } from "./WorkViews";

const pages = [
  "Overview",
  "My work",
  "Projects",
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
type EditorPanel = { view: "editor"; row: Item };
type MeetingPanel = { view: "meeting"; row: Meeting };
type Panel =
  | "Search"
  | "Notifications"
  | "Menu"
  | "Reset preview"
  | EditorPanel
  | MeetingPanel
  | Detail
  | null;
const resourceIcons = [BookOpen, Palette, FileText, FileText];
function panelTitle(panel: NonNullable<Panel>) {
  if (typeof panel === "string") return panel;
  if (!("view" in panel)) return panel.title;
  if (panel.view === "meeting") return panel.row.title;
  return (panel.row.id ? "Edit " : "New ") + panel.row.kind;
}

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
  const { data, today, update, warning } = useWorkspace();
  const [selectedDate, setDay] = useState("");
  const day = selectedDate || today;
  const [projectId, setProjectId] = useState("");
  const [scope, setScope] = useState("Mine");
  const [taskProject, setTaskProject] = useState("");
  const [stage, setStage] = useState("All");
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(timer);
  }, [message]);
  const [query, setQuery] = useState("");
  const [unread, setUnread] = useState(true);
  const [filter, setFilter] = useState("All");
  const go = (name: Page) => {
    setPanel(null);
    setPage(name);
    setProjectId("");
    setStage("All");
    setScope("Mine");
    setTaskProject("");
    setDay("");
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

  if (!data)
    return (
      <div className="hub">
        <p className="bound empty">Loading Staff Hub…</p>
      </div>
    );
  const { tasks, meetings, projects } = data;
  const mine = tasks.filter((t) => t.owner === people[0].title);
  const due = mine.filter((t) => !t.done && t.date === today).length;
  const overview = page === "Overview";
  const schedule = meetings.filter((m) => m.date === (overview ? today : day));
  const project = projects.find((p) => p.id === projectId);
  const projectTasks = tasks.filter((t) => t.project === projectId);
  const projectMeetings = meetings.filter((m) => m.project === projectId);
  const current = progress(projectTasks);
  const active = projects.filter((p) => p.stage === "Active");
  const filtered = projects.filter((p) => stage === "All" || p.stage === stage);
  const newItem = (kind: Item["kind"], meeting?: Meeting) =>
    edit(
      draft(
        kind,
        kind === "project"
          ? shift(today, 14)
          : meeting
            ? meeting.date > today
              ? meeting.date
              : today
            : page === "Calendar"
              ? day
              : today,
        meeting?.project ?? (projectId || taskProject),
        meeting?.id,
      ),
    );
  function openProject(p: Project) {
    go("Projects");
    setProjectId(p.id);
  }
  function edit(row: Item) {
    setPanel({ view: "editor", row });
  }
  function openMeeting(row: Meeting) {
    setPanel({ view: "meeting", row });
  }
  function showItem(row: Item) {
    if (row.kind === "project") openProject(row);
    else if (row.kind === "meeting") openMeeting(row);
    else edit(row);
  }
  function storeItem(row: Item) {
    update(save(data!, row));
    setPanel(null);
    if (row.kind === "project") openProject(row);
    if (row.kind === "meeting") {
      if (page === "Calendar") setDay(row.date);
      openMeeting(row);
    }
    if (row.kind === "task") {
      if (page === "My work") {
        setFilter("All");
        setTaskProject("");
        if (row.owner !== people[0].title) setScope("Team");
      }
      if (page === "Calendar") setDay(row.date);
      const parent = meetings.find(
        (m) => m.id === row.meeting && m.project === row.project,
      );
      if (parent) openMeeting(parent);
    }
    setMessage("Saved “" + row.title + "”");
  }
  function deleteItem(row: Item) {
    update(remove(data!, row));
    setPanel(null);
    if (row.kind === "project") go("Projects");
    setMessage("Deleted “" + row.title + "”");
  }
  const results: (Detail & { item?: Item })[] = [
    ...projects.map((item) => ({
      item,
      title: item.title,
      label: "Project · " + item.owner,
      body: item.notes,
    })),
    ...tasks.map((item) => ({
      item,
      title: item.title,
      label: "Task · " + item.owner,
      body: item.notes,
    })),
    ...meetings.map((item) => ({
      item,
      title: item.title,
      label: "Meeting · " + display(item.date) + " · " + item.start,
      body: item.agenda,
    })),
    ...people,
    ...news,
    ...resources.map((r) => ({ ...r, download: true })),
  ].filter((r) =>
    (r.title + " " + r.label + " " + r.body)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const taskList = (rows: Task[]) => (
    <TaskList
      data={data}
      tasks={rows}
      today={today}
      edit={edit}
      toggle={(t) => update(save(data, { ...t, done: !t.done }))}
    />
  );
  const newTask = (
    <button className="primary" onClick={() => newItem("task")}>
      <Plus />
      New task
    </button>
  );
  const newMeeting = (
    <button className="primary" onClick={() => newItem("meeting")}>
      <Plus />
      New meeting
    </button>
  );
  const agenda = <Agenda meetings={schedule} open={openMeeting} />;
  const meeting =
    panel &&
    typeof panel === "object" &&
    "view" in panel &&
    panel.view === "meeting"
      ? panel.row
      : null;
  const meetingProject = projects.find((p) => p.id === meeting?.project);
  const nav = pages.slice(0, 6).map((name) => (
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

      {warning && (
        <p className="bound" role="alert">
          {warning}
        </p>
      )}
      {message && !panel && (
        <div className="flash" role="status">
          {message}
        </div>
      )}
      {overview ? (
        <>
          <section className="welcome">
            <div className="bound">
              <div className="hero-copy">
                <div className="eyebrow">
                  {display(today, { dateStyle: "full" })}
                </div>
                <h1>
                  Welcome back, <em>Michael.</em>
                </h1>
                <p aria-live="polite">
                  You have{" "}
                  <b>
                    {due} {due === 1 ? "task" : "tasks"} due
                  </b>{" "}
                  and{" "}
                  <b>
                    {schedule.length}{" "}
                    {schedule.length === 1 ? "meeting" : "meetings"}
                  </b>{" "}
                  today.
                </p>
                {newTask}
              </div>
              <div className="collage" aria-hidden="true" />
            </div>
          </section>
          <div className="bound columns">
            <section>
              {sectionHead("My tasks", "View all", "My work")}
              {taskList(
                mine
                  .filter((t) => !t.done)
                  .sort(byDue)
                  .slice(0, 4),
              )}
            </section>
            <section>
              {sectionHead("Today’s schedule", "Calendar", "Calendar")}
              {agenda}
            </section>
            {active.length > 0 && (
              <section className="span-all">
                {sectionHead("Active projects", "View all", "Projects")}
                <ProjectCards
                  data={data}
                  projects={active.slice(0, 3)}
                  open={openProject}
                />
              </section>
            )}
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
        <div
          className={"bound sub" + (page === "Projects" ? " project-page" : "")}
        >
          {project ? (
            <button className="more" onClick={() => go("Projects")}>
              <ArrowLeft /> All projects
            </button>
          ) : (
            <div className="eyebrow">TBPI staff hub</div>
          )}
          <div className="hub-row page-title">
            <h1>
              {project?.title || page}
              <em>.</em>
            </h1>
            {page === "My work" && newTask}
            {page === "Calendar" && newMeeting}
            {page === "Projects" &&
              (project ? (
                <button className="secondary" onClick={() => edit(project)}>
                  <Pencil />
                  Edit project
                </button>
              ) : (
                <button className="primary" onClick={() => newItem("project")}>
                  <Plus />
                  New project
                </button>
              ))}
          </div>
          {page === "Projects" &&
            (!project ? (
              <>
                <div className="tabs">
                  {["All", "Active", "On hold", "Completed"].map((f) => (
                    <button
                      key={f}
                      aria-pressed={stage === f}
                      onClick={() => setStage(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                {filtered.length ? (
                  <ProjectCards
                    projects={filtered}
                    data={data}
                    open={openProject}
                  />
                ) : (
                  <p className="empty">No projects in this view.</p>
                )}
              </>
            ) : (
              <>
                <div className="brief">
                  <div>
                    <div className="stage" data-state={project.stage}>
                      {project.stage}
                    </div>
                    <p>{project.notes}</p>
                    <small>
                      Led by {project.owner} · Target{" "}
                      {display(project.date, { dateStyle: "medium" })}
                    </small>
                  </div>
                  <div>
                    <span className="hub-row">
                      <span>
                        {current.done} of {current.total} tasks complete
                      </span>
                      <b>{current.percent}%</b>
                    </span>
                    <progress
                      aria-label="Project completion"
                      max="100"
                      value={current.percent}
                    />
                  </div>
                </div>
                <div className="columns">
                  <section>
                    <div className="hub-row section-head">
                      <h2>Tasks</h2>
                      {newTask}
                    </div>
                    {taskList(projectTasks)}
                  </section>
                  <section>
                    <div className="hub-row section-head">
                      <h2>Meetings</h2>
                      {newMeeting}
                    </div>
                    <Agenda
                      meetings={projectMeetings}
                      open={openMeeting}
                      dates
                    />
                  </section>
                </div>
              </>
            ))}
          {page === "My work" && (
            <>
              <div className="tabs filters">
                {["All", "Open", "Overdue", "Completed"].map((f) => (
                  <button
                    key={f}
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
                <select
                  aria-label="Task ownership"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                >
                  <option value="Mine">My tasks</option>
                  <option value="Team">All staff</option>
                </select>
                <select
                  aria-label="Filter by project"
                  value={taskProject}
                  onChange={(e) => setTaskProject(e.target.value)}
                >
                  <option value="">All projects</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
              {taskList(
                (scope === "Mine" ? mine : tasks).filter(
                  (t) =>
                    (!taskProject || t.project === taskProject) &&
                    (filter === "All" ||
                      (filter === "Overdue"
                        ? t.date < today && !t.done
                        : t.done === (filter === "Completed"))),
                ),
              )}
            </>
          )}
          {page === "Calendar" && (
            <>
              <WeekPicker data={data} day={day} setDay={setDay} today={today} />
              <div className="cal-key">
                <i /> Meetings <i className="task-dot" /> Open tasks
              </div>
              <h2>
                {display(day, {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </h2>
              {agenda}
              <div className="hub-row section-head">
                <h2>Tasks due</h2>
                {newTask}
              </div>
              {taskList(tasks.filter((t) => t.date === day))}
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
        <span>Preview · This browser only</span>
        <button onClick={() => setPanel("Reset preview")}>Reset preview</button>
      </footer>
      {panel && (
        <Modal
          key={panelTitle(panel)}
          title={panelTitle(panel)}
          close={() => setPanel(null)}
        >
          {panel === "Reset preview" && (
            <>
              <p>
                Replace the projects, tasks and meetings saved in this browser
                with fresh sample records?
              </p>
              <div className="actions">
                <button className="secondary" onClick={() => setPanel(null)}>
                  Cancel
                </button>
                <button
                  className="primary danger"
                  onClick={() => {
                    update(example(today));
                    go("Overview");
                    setUnread(true);
                  }}
                >
                  Restore sample data
                </button>
              </div>
            </>
          )}
          {typeof panel === "object" &&
            "view" in panel &&
            panel.view === "editor" && (
              <Editor
                item={panel.row}
                workspace={data}
                onSave={storeItem}
                onRemove={deleteItem}
                openMeeting={openMeeting}
              />
            )}
          {meeting && (
            <>
              <small>
                {display(meeting.date, { dateStyle: "full" })} · {meeting.start}
                –{meeting.end}
              </small>
              <p>
                {meeting.place}{" "}
                {meeting.attendees.length > 0 && (
                  <small>{meeting.attendees.join(" · ")}</small>
                )}
              </p>
              {meetingProject && (
                <button
                  className="more"
                  onClick={() => openProject(meetingProject)}
                >
                  {meetingProject.title} <ArrowRight />
                </button>
              )}
              {meeting.agenda && (
                <p>
                  <strong>Agenda</strong>
                  {meeting.agenda}
                </p>
              )}
              {meeting.notes && (
                <p>
                  <strong>Notes and decisions</strong>
                  {meeting.notes}
                </p>
              )}
              <div className="actions">
                <button className="secondary" onClick={() => edit(meeting)}>
                  <Pencil />
                  Edit meeting
                </button>
                <button
                  className="primary"
                  onClick={() => newItem("task", meeting)}
                >
                  <Plus />
                  Add action
                </button>
              </div>
              <h3>Follow-up tasks</h3>
              {taskList(tasks.filter((t) => t.meeting === meeting.id))}
            </>
          )}
          {typeof panel === "object" && !("view" in panel) && (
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
                  onClick={() => (r.item ? showItem(r.item) : setPanel(r))}
                >
                  {r.title}
                  <small>{r.label}</small>
                </button>
              ))}
              {!results.length && <p>No matches. Try a different search.</p>}
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
