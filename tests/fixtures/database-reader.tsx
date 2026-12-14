// Browser-only test entry. Served exclusively by Playwright interception, never an app route.
import { createRoot } from "react-dom/client";
import CloudAcademy from "../../src/components/CloudAcademy";
createRoot(document.getElementById("root")!).render(<CloudAcademy />);
