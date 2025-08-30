import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { NoteService } from "../services/NoteService";
import type { INoteCreate, INoteUpdate } from "../types/noteModel";
import { apiWebClient, ProblemDetailsError } from "@/shared/api/apiClient";


const noteService = new NoteService(apiWebClient);

export const useGetNotes = (pageNumber: number = 1, pageSize: number = 10) => {
  return useQuery({
    queryKey: ["notes", pageNumber, pageSize],
    queryFn: () => noteService.getNotes(pageNumber, pageSize),
  });
};

export const useGetAllNotes = (
  pageNumber: number = 1,
  pageSize: number = 10
) => {
  return useQuery({
    queryKey: ["notes", pageNumber, pageSize],
    queryFn: () => noteService.getAllNotes(pageNumber, pageSize),
  });
};

export const useGetNote = (noteId: number) => {
  return useQuery({
    queryKey: ["note", noteId],
    queryFn: () => noteService.getNoteById(noteId),
    enabled: !!noteId,
  });
};

export const useCreateNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (note: INoteCreate) => noteService.createNote(note),
    onSuccess: () => {
      toast.success("Note created successfully!");
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (error) => {
      if (error instanceof ProblemDetailsError) {
        toast.error(`Error: ${error.problemDetails.title || error.message}`);
      } else {
        toast.error(`Failed to create note: ${error?.message}`);
      }
    },
  });
};

export const useUpdateNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (note: INoteUpdate) => noteService.updateNote(note),
    onSuccess: (data, variables) => {
      toast.success(`Note "${variables.content}" updated successfully!`);
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["note", variables.id] });
    },
    onError: (error, variables) => {
      const note = `ID ${variables?.id}`;
      if (error instanceof ProblemDetailsError) {
        toast.error(
          `Error updating ${note}: ${
            error.problemDetails.title || error.message
          }`
        );
      } else {
        toast.error(`Failed to update ${note}: ${error?.message}`);
      }
    },
  });
};

export const useDeleteNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (noteId: number) => noteService.deleteNote(noteId),
    onSuccess: (data, noteId) => {
      toast.success(`Note ID: ${noteId} deleted successfully!`);
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["note", noteId] });
    },
    onError: (error, noteId) => {
      if (error instanceof ProblemDetailsError) {
        toast.error(
          `Error deleting note ${noteId}: ${
            error.problemDetails.title || error.message
          }`
        );
      } else {
        toast.error(`Failed to delete note ${noteId}: ${error?.message}`);
      }
    },
  });
};
