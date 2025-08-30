import type { PagedResult } from "@/shared/types";
import type { INoteCreate, INoteModel, INoteUpdate } from "../types";
import type ApiWebClient from "@/shared/api/apiClient";


export class NoteService {
  private readonly client: ApiWebClient;

  public constructor(client: ApiWebClient) {
    this.client = client;
  }

  public async getNotes(
    pageNumber: number = 1,
    pageSize: number = 10
  ): Promise<PagedResult<INoteModel>> {
    const response = await this.client.get(
      `/api/notes?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    return response as PagedResult<INoteModel>;
  }
  public async getAllNotes(
    pageNumber: number = 1,
    pageSize: number = 10
  ): Promise<PagedResult<INoteModel>> {
    const response = await this.client.get(
      `/api/notes/all?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );

    return response as PagedResult<INoteModel>;
  }

  public async getNoteById(noteId: number): Promise<INoteModel> {
    const response = await this.client.get(`/api/notes/${noteId}`);

    return response as INoteModel;
  }

  public async createNote(note: INoteCreate): Promise<void> {
    const formData = new FormData();
    formData.append("Content", note.content);

    await this.client.post("/api/notes/create", formData, {
      headers: { "Content-Type": "application/json" },
    });
  }

  public async updateNote(note: INoteUpdate): Promise<void> {
    const formData = new FormData();
    formData.append("Id", note.id.toString());
    formData.append("Content", note.content);

    await this.client.put(`/api/notes/${note.id}`, formData, {
      headers: { "Content-Type": "application/json" },
    });
  }

  public async deleteNote(noteId: number): Promise<void> {
    await this.client.delete(`/api/notes/${noteId}`);
  }
}
