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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Switch } from "~/components/ui/switch";
import { Textarea } from "~/components/ui/textarea";
import type { RouterOutputs } from "~/trpc/react";

type CategoryItem = RouterOutputs["catalog"]["listCategories"][number];
type ProductItem = RouterOutputs["catalog"]["listProducts"]["items"][number];

type ProductFormState = {
  id?: number;
  name: string;
  sku: string;
  categoryId: string;
  description: string;
  imageUrl: string;
  price: string;
  stock: string;
  lowStockThreshold: string;
  status: "active" | "draft" | "archived";
  featured: boolean;
};

function getInitialState(product?: ProductItem | null): ProductFormState {
  if (!product) {
    return {
      name: "",
      sku: "",
      categoryId: "",
      description: "",
      imageUrl: "",
      price: "",
      stock: "0",
      lowStockThreshold: "15",
      status: "active",
      featured: false,
    };
  }

  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    categoryId: String(product.categoryId),
    description: product.description ?? "",
    imageUrl: product.imageUrl ?? "",
    price: String(Math.round(product.priceInCents / 100)),
    stock: String(product.stock),
    lowStockThreshold: String(product.lowStockThreshold),
    status: product.status,
    featured: product.featured,
  };
}

export function ProductDialog({
  open,
  onOpenChange,
  categories,
  product,
  isPending,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: CategoryItem[];
  product?: ProductItem | null;
  isPending: boolean;
  onSubmit: (values: {
    id?: number;
    name: string;
    sku: string;
    categoryId: number;
    description: string;
    imageUrl: string;
    priceInCents: number;
    stock: number;
    lowStockThreshold: number;
    status: "active" | "draft" | "archived";
    featured: boolean;
  }) => Promise<void>;
}) {
  const [values, setValues] = useState<ProductFormState>(() => getInitialState(product));

  useEffect(() => {
    if (open) {
      setValues(getInitialState(product));
    }
  }, [open, product]);

  const title = product ? "Editar producto" : "Agregar producto";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[720px] rounded-[30px] p-0 sm:max-w-[720px]">
        <DialogHeader className="gap-2 border-b border-slate-200 px-6 pt-6 pb-5">
          <DialogTitle className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
            {title}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Carga toda la informacion operativa del producto para manejar precio,
            disponibilidad y visibilidad interna.
          </DialogDescription>
        </DialogHeader>

        <form
          className="grid gap-5 px-6 py-6"
          onSubmit={async (event) => {
            event.preventDefault();
            await onSubmit({
              id: values.id,
              name: values.name.trim(),
              sku: values.sku.trim().toUpperCase(),
              categoryId: Number(values.categoryId),
              description: values.description.trim(),
              imageUrl: values.imageUrl.trim(),
              priceInCents: Number(values.price || "0") * 100,
              stock: Number(values.stock || "0"),
              lowStockThreshold: Number(values.lowStockThreshold || "0"),
              status: values.status,
              featured: values.featured,
            });
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="product-name">Nombre del producto</Label>
              <Input
                id="product-name"
                value={values.name}
                onChange={(event) =>
                  setValues((current) => ({ ...current, name: event.target.value }))
                }
                placeholder="Ej. Mate de Calabaza Premium"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-sku">SKU</Label>
              <Input
                id="product-sku"
                value={values.sku}
                onChange={(event) =>
                  setValues((current) => ({ ...current, sku: event.target.value }))
                }
                placeholder="MAT-001"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Categoria</Label>
              <Select
                value={values.categoryId}
                onValueChange={(categoryId) =>
                  setValues((current) => ({ ...current, categoryId }))
                }
              >
                <SelectTrigger className="h-11 w-full rounded-2xl border-slate-200 bg-white px-4">
                  <SelectValue placeholder="Selecciona una categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={String(category.id)}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-price">Precio (ARS)</Label>
              <Input
                id="product-price"
                type="number"
                min={0}
                value={values.price}
                onChange={(event) =>
                  setValues((current) => ({ ...current, price: event.target.value }))
                }
                placeholder="35000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-stock">Stock actual</Label>
              <Input
                id="product-stock"
                type="number"
                min={0}
                value={values.stock}
                onChange={(event) =>
                  setValues((current) => ({ ...current, stock: event.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-threshold">Umbral de stock bajo</Label>
              <Input
                id="product-threshold"
                type="number"
                min={0}
                value={values.lowStockThreshold}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    lowStockThreshold: event.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Estado</Label>
              <Select
                value={values.status}
                onValueChange={(status: "active" | "draft" | "archived") =>
                  setValues((current) => ({ ...current, status }))
                }
              >
                <SelectTrigger className="h-11 w-full rounded-2xl border-slate-200 bg-white px-4">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Activo</SelectItem>
                  <SelectItem value="draft">Borrador</SelectItem>
                  <SelectItem value="archived">Archivado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="product-image">Imagen (ruta publica)</Label>
              <Input
                id="product-image"
                value={values.imageUrl}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    imageUrl: event.target.value,
                  }))
                }
                placeholder="/products/mate-imperial.png"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="product-description">Descripcion interna</Label>
              <Textarea
                id="product-description"
                value={values.description}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    description: event.target.value,
                  }))
                }
                placeholder="Detalles del producto, notas de equipo o argumento comercial."
                className="min-h-28 rounded-2xl border-slate-200 bg-white"
              />
            </div>

            <div className="md:col-span-2">
              <div className="flex items-center justify-between rounded-[24px] border border-slate-200 bg-slate-50/70 px-4 py-4">
                <div className="space-y-1">
                  <p className="font-medium text-slate-950">Marcar como destacado</p>
                  <p className="text-sm text-slate-500">
                    Sirve para priorizar productos en reportes y futuras vitrinas.
                  </p>
                </div>
                <Switch
                  checked={values.featured}
                  onCheckedChange={(featured) =>
                    setValues((current) => ({ ...current, featured }))
                  }
                />
              </div>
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
              disabled={isPending || !values.categoryId}
            >
              {isPending ? "Guardando..." : product ? "Guardar cambios" : "Crear producto"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
