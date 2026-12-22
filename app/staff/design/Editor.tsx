"use client";

import { useState, type FormEvent } from "react";
import { people } from "./sample";
import {
  priorities,
  stages,
  type Workspace,
  type Item,
  type Project,
  type Meeting,
  type Task,
} from "./workspace";

export function draft(
  kind: Item["kind"],
  date: string,
  project = "",
  meeting = "",
): Item {
  const base = { id: "", date, title: "", notes: "", owner: people[0].title };
  if (kind === "project") return { ...base, kind, stage: "Active" };
  if (kind === "task")
    return { ...base, kind, project, meeting, priority: "Normal", done: false };
  return {
    kind,
    id: "",
    date,
    title: "",
    notes: "",
    project,
    attendees: [base.owner],
    place: "Microsoft Teams",
    agenda: "",
    start: "10:00",
    end: "10:30",
  };
}

export function Editor({
  item,
  workspace,
  onSave,
  onRemove,
  openMeeting,
}: {
  item: Item;
  workspace: Workspace;
  onSave: (row: Item) => void;
  onRemove: (row: Item) => void;
  openMeeting: (m: Meeting) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [project, setProject] = useState(
    item.kind === "project" ? "" : item.project,
  );
  const origin =
    item.kind === "task"
      ? workspace.meetings.find((m) => m.id === item.meeting)
      : undefined;
  const [meeting, setMeeting] = useState(origin?.id || "");
  const linked =
    item.kind === "meeting" &&
    item.id &&
    workspace.tasks.some((t) => t.meeting === item.id);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const field = (key: string) => String(f.get(key) ?? "").trim();
    const common = {
      id: item.id || crypto.randomUUID(),
      title: field("title"),
      notes: field("notes"),
      date: field("date"),
    };
    if (!common.title) return setError("Enter a name.");
    if (item.kind === "project") {
      if (
        workspace.projects.some(
          (p) =>
            p.id !== item.id &&
            p.title.toLowerCase() === common.title.toLowerCase(),
        )
      )
        return setError("Choose a different project name.");
      onSave({
        ...common,
        kind: item.kind,
        stage: field("stage") as Project["stage"],
        owner: field("owner"),
      });
    } else if (item.kind === "task") {
      onSave({
        ...common,
        kind: item.kind,
        owner: field("owner"),
        project,
        meeting,
        priority: field("priority") as Task["priority"],
        done: f.has("done"),
      });
    } else {
      if (field("start") >= field("end"))
        return setError("Choose an end time after the start time.");
      onSave({
        ...common,
        kind: item.kind,
        agenda: field("agenda"),
        project,
        place: field("place"),
        start: field("start"),
        end: field("end"),
        attendees: f.getAll("attendees").map(String),
      });
    }
  }
  if (confirm)
    return (
      <>
        <p>
          Delete “{item.title}”?{" "}
          {item.kind === "project"
            ? "Tasks and meetings will be kept without a project."
            : item.kind === "meeting"
              ? "Follow-up tasks will be kept."
              : "This cannot be undone."}
        </p>
        <div className="actions">
          <button className="secondary" onClick={() => setConfirm(false)}>
            Cancel
          </button>
          <button className="primary danger" onClick={() => onRemove(item)}>
            Confirm deletion
          </button>
        </div>
      </>
    );
  return (
    <form onSubmit={submit}>
      <label>
        {item.kind === "meeting"
          ? "Meeting title"
          : item.kind === "task"
            ? "Task name"
            : "Project name"}
        <input
          name="title"
          defaultValue={item.title}
          required
          autoFocus={!item.id}
          maxLength={120}
        />
      </label>
      {item.kind !== "project" && (
        <label>
          Project
          <select
            name="project"
            value={project}
            onChange={(e) => {
              setProject(e.target.value);
              setMeeting("");
            }}
          >
            <option value="">No project</option>
            {workspace.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
          {linked && project !== item.project && (
            <small>Linked tasks will move with this meeting.</small>
          )}
        </label>
      )}
      {item.kind === "task" &&
        workspace.meetings.some((m) => m.project === project) && (
          <label>
            Related meeting
            <select
              value={meeting}
              onChange={(e) => setMeeting(e.target.value)}
            >
              <option value="">None</option>
              {workspace.meetings
                .filter((m) => m.project === project)
                .map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} · {m.date}
                  </option>
                ))}
            </select>
          </label>
        )}
      <div className="field-pair">
        <label>
          {item.kind === "meeting"
            ? "Date"
            : item.kind === "project"
              ? "Target date"
              : "Due date"}
          <input
            name="date"
            type="date"
            defaultValue={item.date}
            min="1900-01-01"
            max="9998-12-31"
            required
          />
        </label>
        {item.kind !== "meeting" && (
          <label>
            {item.kind === "project" ? "Status" : "Priority"}
            {item.kind === "project" ? (
              <select name="stage" defaultValue={item.stage}>
                {stages.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : (
              <select name="priority" defaultValue={item.priority}>
                {priorities.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            )}
          </label>
        )}
      </div>
      {item.kind !== "meeting" ? (
        <label>
          {item.kind === "project" ? "Project lead" : "Assigned to"}
          <select name="owner" defaultValue={item.owner}>
            {people.map((p) => (
              <option key={p.title}>{p.title}</option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <div className="field-pair">
            <label>
              Start
              <input
                type="time"
                name="start"
                defaultValue={item.start}
                required
              />
            </label>
            <label>
              End
              <input type="time" name="end" defaultValue={item.end} required />
            </label>
          </div>
          <label>
            Location
            <input name="place" defaultValue={item.place} maxLength={120} />
          </label>
          <fieldset>
            <legend>Attendees</legend>
            {people.map((p) => (
              <label className="choice" key={p.title}>
                <input
                  type="checkbox"
                  value={p.title}
                  name="attendees"
                  defaultChecked={item.attendees.includes(p.title)}
                />
                {p.title}
              </label>
            ))}
          </fieldset>
          <label>
            Agenda
            <textarea name="agenda" rows={3} defaultValue={item.agenda} />
          </label>
        </>
      )}
      <label>
        {item.kind === "project"
          ? "Project brief"
          : item.kind === "meeting"
            ? "Notes and decisions"
            : "Notes"}
        <textarea name="notes" rows={3} defaultValue={item.notes} />
      </label>
      {item.kind === "task" && (
        <label className="choice">
          <input type="checkbox" name="done" defaultChecked={item.done} />
          Completed
        </label>
      )}
      <small>
        Preview only. Saved in this browser. No invitations or messages are
        sent.
      </small>
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        <button className="primary" type="submit">
          {item.id
            ? "Save changes"
            : item.kind === "task"
              ? "Add task"
              : item.kind === "meeting"
                ? "Schedule meeting"
                : "Create project"}
        </button>
        {item.id && (
          <button
            className="delete"
            type="button"
            onClick={() => setConfirm(true)}
          >
            Delete {item.kind}
          </button>
        )}
      </div>
      {origin && item.id && (
        <button
          className="more"
          type="button"
          onClick={() => openMeeting(origin)}
        >
          View original meeting · {origin.title}
        </button>
      )}
    </form>
  );
}
