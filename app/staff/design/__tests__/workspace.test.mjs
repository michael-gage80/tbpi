// Run with Node 22.18+ from the repo root: node --test app/staff/design/__tests__/workspace.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  workspaceSchema,
  progress,
  save,
  remove,
  weekOf,
  shift,
} from "../workspace.ts";

const common = { title: "Briefing", notes: "", date: "2026-05-01" };
const project = {
  ...common,
  kind: "project",
  id: "p",
  stage: "Active",
  owner: "Lead",
};
const meeting = {
  ...common,
  kind: "meeting",
  id: "m",
  project: "p",
  start: "09:30",
  end: "10:00",
  place: "London",
  agenda: "",
  attendees: [],
};
const task = {
  ...common,
  kind: "task",
  id: "a",
  meeting: "m",
  project: "p",
  owner: "Lead",
  done: false,
  priority: "High",
};
const original = workspaceSchema.parse({
  projects: [project],
  meetings: [meeting],
  tasks: [task],
});

test("follow-ups move with a meeting and survive its deletion", () => {
  const moved = save(original, { ...meeting, project: "" });
  assert.equal(moved.tasks[0].project, "");
  const kept = remove(moved, meeting);
  assert.equal(kept.tasks[0].meeting, "");
  assert.equal(kept.tasks[0].id, "a");
  assert.equal(original.tasks[0].project, "p");
});
test("reassigning a task unlinks it from an unrelated meeting", () => {
  const next = save(original, { ...task, project: "" });
  assert.equal(next.tasks[0].meeting, "");
  assert.deepEqual(next.meetings, original.meetings);
});
test("removing a project preserves the meeting and its actions", () => {
  const next = remove(original, project);
  assert.equal(next.projects.length, 0);
  assert.equal(next.meetings[0].project, "");
  assert.equal(next.tasks[0].project, "");
  assert.equal(next.tasks[0].meeting, "m");
});
test("task progress reflects edits without duplicating tasks", () => {
  const next = save(original, { ...task, done: true });
  assert.deepEqual(progress(next.tasks), { done: 1, total: 1, percent: 100 });
  assert.equal(progress(remove(next, task).tasks).percent, 0);
  assert.equal(progress(original.tasks).percent, 0);
});
test("invalid meeting times are rejected", () => {
  assert.equal(
    workspaceSchema.safeParse({
      ...original,
      meetings: [{ ...meeting, end: "09:30" }],
    }).success,
    false,
  );
});
test("week navigation stays on local calendar dates at year and daylight saving boundaries", () => {
  assert.equal(weekOf("2027-01-03")[0], "2026-12-28");
  assert.equal(shift("2026-03-29", 1), "2026-03-30");
});
