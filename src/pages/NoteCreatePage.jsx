import { useParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";

const param = useParams();

const queryClient = useQueryClient();

const handleNoteCreatePage = async();

export default function NoteCreatePage() {
  return <div>NoteCreatePage</div>;
}
