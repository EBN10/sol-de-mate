"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import type { RouterOutputs } from "~/trpc/react";

type CategoryItem = RouterOutputs["catalog"]["listCategories"][number];

type CategoryFormState = {
  id?: number;
  name: string;
  description: string;
  accentColor: string;
};

function getInitialState(category?: CategoryItem | null): CategoryFormState {
  if (!category) {
    return {
      name: "",
      description: "",
      accentColor: "#2A7AB5",
    };
  }

  return {
    id: category.id,
    name: category.name,
    description: category.description ?? "",
    accentColor: category.accentColor,
  };
}

export function CategoryDialog({
  open,
  onOpenChange,
  category,
  isPending,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: CategoryItem | null;
  isPending: boolean;
  onSubmit: (values: {
    id?: number;
    name: string;
    description: string;
    accentColor: string;
  }) => Promise<void>;
}) {
  const [values, setValues] = useState<CategoryFormState>(() => getInitialState(category));

  useEffect(() => {
    if (open) {
      setValues(getInitialState(category));
    }
  }, [open, category]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[560px] rounded-[30px] p-0 sm:max-w-[560px]">
        <DialogHeader className="gap-2 border-b border-slate-200 px-6 pt-6 pb-5">
          <DialogTitle className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
            {category ? "Editar categoria" : "Crear categoria"}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Organiza el surtido del backoffice y define un acento visual para reconocer cada familia.
          </DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-5 px-6 py-6"
          onSubmit={async (event) => {
            event.preventDefault();
            await onSubmit({
              id: values.id,
              name: values.name.trim(),
              description: values.description.trim(),
              accentColor: values.accentColor,
            });
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="category-name">Nombre</Label>
            <Input
              id="category-name"
              value={values.name}
              onChange={(event) =>
                setValues((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Ej. Mates"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-description">Descripcion</Label>
            <Textarea
              id="category-description"
              value={values.description}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              placeholder="Breve descripcion interna de la familia de productos."
              className="min-h-24 rounded-2xl border-slate-200 bg-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-color">Color de acento</Label>
            <div className="flex items-center gap-3 rounded-[22px] border border-slate-200 bg-white px-3 py-3">
              <input
                id="category-color"
                type="color"
                value={values.accentColor}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    accentColor: event.target.value,
                  }))
                }
                className="size-12 rounded-2xl border-0 bg-transparent p-0"
              />
              <Input
                value={values.accentColor}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    accentColor: event.target.value,
                  }))
                }
                pattern="^#([A-Fa-f0-9]{6})$"
                className="border-0 shadow-none focus-visible:ring-0"
              />
            </div>
          </div>

          <DialogFooter className="mx-0 mb-0 rounded-b-[30px] border-slate-200 bg-slate-50/70 px-6">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-2xl px-5"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-2xl px-5 font-semibold"
              disabled={isPending}
            >
              {isPending
                ? "Guardando..."
                : category
                  ? "Guardar cambios"
                  : "Crear categoria"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
