import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { useEffect } from "react";
import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { useUpdateNote } from "../../tasks/hooks/useNoteService";
import { type INoteModel, type INoteUpdate } from "../types";

// Define the component's props
interface UpdateNoteDialogProps {
  note: INoteModel;
  isOpen: boolean;
  onClose: () => void;
}

export function UpdateNoteDialog({
  note,
  isOpen,
  onClose,
}: UpdateNoteDialogProps) {
  const updateNoteMutation = useUpdateNote();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<INoteUpdate>();

  useEffect(() => {
    if (note) {
      reset({ id: note.id, content: note.content });
    }
  }, [note, reset]);

  const onSubmit: SubmitHandler<INoteUpdate> = (data) => {
    updateNoteMutation.mutate(data, {
      onSuccess: () => {
        onClose(); // Close the dialog
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit Note #{note.id}</DialogTitle>
            <DialogDescription>
              Make changes to your note. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Controller
              name="content"
              control={control}
              rules={{ required: "Content is required" }}
              render={({ field, fieldState: { error } }) => (
                <div className="grid gap-2">
                  <Label htmlFor="content-edit" className="text-right">
                    Content
                  </Label>
                  <Input id="content-edit" className="col-span-3" {...field} />
                  {error && (
                    <p className="text-sm text-red-500">
                      {error.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || updateNoteMutation.isPending}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
