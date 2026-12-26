import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ResumeDocument from "./ResumeDocument";
import type { Resume } from "./types";
import resume from "../resume.json";
import "./resume.css";
import "./demo.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="toolbar print-hide">
      <span>
        Edit <code>resume.json</code>, then save as PDF.
      </span>
      <button onClick={() => window.print()}>Print / Save as PDF</button>
    </div>
    <main>
      <ResumeDocument resume={resume as Resume} />
    </main>
  </StrictMode>,
);
