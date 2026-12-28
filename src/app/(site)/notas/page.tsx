import { NotesIndex, notesIndexMetadata } from "@/components/Notes";

export const metadata = notesIndexMetadata("es");

export default function Page() {
  return <NotesIndex lang="es" />;
}
