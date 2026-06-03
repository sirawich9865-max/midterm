import { router } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";

export default function App() {
  return <QueryClientProvider router={router} />;
}
