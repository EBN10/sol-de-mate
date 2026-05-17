"use client";

import { useState } from "react";
import { Layers3, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  AdminPageHeader,
  AdminSectionHeading,
  AdminSurface,
} from "./admin-primitives";
import { CategoryDialog } from "./category-dialog";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { api, type RouterOutputs } from "~/trpc/react";
import { formatCurrency, formatNumber } from "../_lib/format";

type CategoryItem = RouterOutputs["catalog"]["listCategories"][number];

export function CategoriesAdminView() {
  const utils = api.useUtils();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const categoriesQuery = api.catalog.listCategories.useQuery();

  const invalidate = async () => {
    await Promise.all([
      utils.catalog.listCategories.invalidate(),
      utils.catalog.listProducts.invalidate(),
      utils.catalog.getDashboardMetrics.invalidate(),
    ]);
  };

  const upsertMutation = api.catalog.upsertCategory.useMutation({
    onSuccess: async () => {
      await invalidate();
      setDialogOpen(false);
      setEditingCategory(null);
      toast.success("Categoria guardada correctamente.");
    },
    onError: (error) => toast.error(error.message),
  });

  const deleteMutation = api.catalog.deleteCategory.useMutation({
    onSuccess: async () => {
      await invalidate();
      toast.success("Categoria eliminada.");
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Categorias"
        description="Administra la estructura del catalogo y mantene ordenado el surtido del panel interno."
        action={
          <Button
            className="h-11 rounded-2xl px-5 text-sm font-semibold shadow-[0_16px_30px_-18px_rgba(42,122,181,0.7)]"
            onClick={() => {
              setEditingCategory(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="size-4" />
            Nueva categoria
          </Button>
        }
      />

      <AdminSurface className="space-y-5">
        <AdminSectionHeading
          title="Mapa de categorias"
          description="Cada tarjeta resume carga de inventario y nivel de alerta del surtido."
        />
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {categoriesQuery.data?.map((category) => (
            <div
              key={category.id}
              className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.96))] p-5 shadow-[0_24px_60px_-48px_rgba(15,23,42,0.35)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex size-12 items-center justify-center rounded-2xl text-white shadow-[0_12px_24px_-16px_rgba(15,23,42,0.35)]"
                    style={{ backgroundColor: category.accentColor }}
                  >
                    <Layers3 className="size-5" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-slate-950">
                      {category.name}
                    </p>
                    <p className="text-sm text-slate-500">{category.slug}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="rounded-xl border-slate-200 bg-white"
                  onClick={() => {
                    setEditingCategory(category);
                    setDialogOpen(true);
                  }}
                >
                  Editar
                </Button>
              </div>

                <p className="mt-4 min-h-12 text-sm leading-6 text-slate-500">
                  {category.description ?? "Sin descripcion interna por ahora."}
                </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Productos
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
                    {formatNumber(category.productCount)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Alertas
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-amber-600">
                    {formatNumber(category.lowStockCount)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Valor
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {formatCurrency(category.inventoryValueInCents)}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <Badge
                  variant="outline"
                  className="h-8 rounded-full border-slate-200 bg-white px-3 text-sm text-slate-600"
                >
                  Color {category.accentColor}
                </Badge>
                <Button
                  variant="outline"
                  className="rounded-xl border-red-200 bg-white text-red-500 hover:bg-red-50 hover:text-red-600"
                  onClick={() => {
                    if (
                      window.confirm(
                        `Eliminar la categoria "${category.name}"? Solo se puede si no tiene productos asociados.`,
                      )
                    ) {
                      deleteMutation.mutate({ id: category.id });
                    }
                  }}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="size-4" />
                  Eliminar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </AdminSurface>

      <CategoryDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            setEditingCategory(null);
          }
        }}
        category={editingCategory}
        isPending={upsertMutation.isPending}
        onSubmit={async (values) => {
          await upsertMutation.mutateAsync(values);
        }}
      />
    </div>
  );
}
