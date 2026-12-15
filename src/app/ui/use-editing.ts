import { useState } from "react";

/** Tracks whether an edit form is open in place of the text it edits. */
export function useEditing() {
  const [status, setStatus] = useState<"unopened" | "open" | "closed">(
    "unopened",
  );
  return {
    editing: status === "open",
    /** True after closing, so keyboard focus can return to the edit button. */
    returnFocus: status === "closed",
    open: () => setStatus("open"),
    close: () => setStatus("closed"),
  };
}
