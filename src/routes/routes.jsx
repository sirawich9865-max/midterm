import { createBrowserRouter } from "react-router";
import NoteCreatePage from "../pages/NoteCreatePage";
import NoteEditPage from "../pages/NoteEditPage";
import NoteListPage from "../pages/NoteListPage";

export const router = createBrowserRouter([
  {
    path: "/notes",
    element: <NoteListPage />,
  },
  {
    path: "/notes/new",
    element: <NoteCreatePage />,
  },
  {
    path: "/notes/:noteId/edit",
    element: <NoteEditPage />,
  },
]);
