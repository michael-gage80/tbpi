"use client";

import { useEffect, useState } from "react";
import { example } from "./sample";
import { localDate, workspaceSchema, type Workspace } from "./workspace";

const key = "tbpi.staff.design.v1";
export function useWorkspace() {
  const [data, setData] = useState<Workspace | null>(null);
  const [today, setToday] = useState("");
  const [warning, setWarning] = useState("");
  useEffect(() => {
    function load() {
      const date = localDate();
      setToday(date);
      try {
        const raw = localStorage.getItem(key);
        setData(raw ? workspaceSchema.parse(JSON.parse(raw)) : example(date));
        setWarning("");
      } catch {
        setData(example(date));
        setWarning("Saved data is unavailable. Only sample records are shown.");
      }
    }
    const handle = window.requestAnimationFrame(load);
    const timer = setInterval(() => setToday(localDate()), 60000);
    return () => {
      cancelAnimationFrame(handle);
      clearInterval(timer);
    };
  }, []);
  function update(next: Workspace) {
    setData(next);
    try {
      localStorage.setItem(key, JSON.stringify(workspaceSchema.parse(next)));
      setWarning("");
    } catch {
      setWarning(
        "Changes are in memory only. Your browser could not save them.",
      );
    }
  }
  return { data, update, today, warning };
}
