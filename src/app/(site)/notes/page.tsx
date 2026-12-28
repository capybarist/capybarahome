import { NotesIndex, notesIndexMetadata } from "@/components/Notes";

export const metadata = notesIndexMetadata("en");

export default function Page() {
  return <NotesIndex lang="en" />;
}
