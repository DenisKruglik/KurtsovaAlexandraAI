import { createStart } from "@tanstack/react-start";

// Used only while prerendering pages during the build. GitHub Pages serves the
// generated HTML and assets directly; no server runs in production.
export const startInstance = createStart(() => ({}));
