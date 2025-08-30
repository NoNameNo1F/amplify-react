import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { useState } from "react";
import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { useCreateNote } from "../hooks/useNoteService";
import type { INoteCreate } from "../types";

export function CreateNoteDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const createNoteMutation = useCreateNote();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<INoteCreate>({
    defaultValues: { content: "" },
  });

  // useEffect(() => {

  // }, [])
  const onSubmit: SubmitHandler<INoteCreate> = (data) => {
    createNoteMutation.mutate(data, {
      onSuccess: () => {
        reset();
        setIsOpen(false);
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Create Note</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create note</DialogTitle>
            <DialogDescription>
              Create a new note. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Controller
              name="content"
              control={control}
              rules={{ required: "Content is required" }}
              render={({ field, fieldState: { error } }) => (
                <div className="grid gap-2">
                  <Label htmlFor="content" className="text-right">
                    Content
                  </Label>
                  <Input id="content" className="col-span-3" {...field} />
                  {error && (
                    <p className="text-sm text-red-500">{error.message}</p>
                  )}
                </div>
              )}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || createNoteMutation.isPending}
            >
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
