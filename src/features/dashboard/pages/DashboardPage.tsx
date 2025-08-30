import withAuth from "@/features/auth/components/HOCs/WithAuthentication";
import {
  CreateNoteDialog,
  DeleteNoteDialog,
  UpdateNoteDialog,
} from "@/features/tasks/components";
import { NoteActions } from "@/features/tasks/components/NoteActions";
import { useGetNotes } from "@/features/tasks/hooks/useNoteService";
import type { INoteModel } from "@/features/tasks/types";
import MiniLoaderPage from "@/shared/components/common/MiniLoader";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { format } from "date-fns";
import { useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
function DashboardPage() {
  const {
    data: notes,
    isLoading: notesLoading,
    error: notesError,
  } = useGetNotes(1, 25);

  const [editingNote, setEditingNote] = useState<INoteModel | null>(null);
  const [deletingNote, setDeletingNote] = useState<INoteModel | null>(null);

  if (notesLoading) {
    return <MiniLoaderPage text="Loading notes..." />;
  }

  if (notesError) {
    return (
      <div className="text-red-500">
        Error loading notes: {notesError.message}
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">My Notes</h1>
          <CreateNoteDialog />
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableCaption>A list of your recent notes.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Content</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notes?.items.map((note) => (
                <TableRow key={note.id}>
                  <TableCell className="font-medium">{note.id}</TableCell>
                  <TableCell>{note.content}</TableCell>
                  <TableCell>
                    {format(new Date(note.createdAt), "dd MMM yyyy, HH:mm")}
                  </TableCell>
                  <TableCell className="text-right">
                    <NoteActions
                      note={note}
                      onEdit={setEditingNote}
                      onDelete={setDeletingNote}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>Total Task</TableCell>
                <TableCell className="text-right">
                  {notes?.pageData.totalCount}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </div>
      {editingNote && (
        <UpdateNoteDialog
          note={editingNote}
          isOpen={!!editingNote}
          onClose={() => setEditingNote(null)}
        />
      )}
      {deletingNote && (
        <DeleteNoteDialog
          note={deletingNote}
          isOpen={!!deletingNote}
          onClose={() => setDeletingNote(null)}
        />
      )}
    </>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export default withAuth(DashboardPage);
// export default withAuthenticator(DashboardPage);
