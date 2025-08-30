interface INoteModel {
  id: number;
  userId: string;
  content: string;
  createdAt: Date;
  modofiedAt?: Date;
}

interface INoteCreate {
  content: string;
}

interface INoteUpdate {
  id: number;
  content: string;
}

export type { INoteCreate, INoteModel, INoteUpdate };
