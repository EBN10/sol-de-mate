"use client";

import { startTransition, useDeferredValue, useState } from "react";
import Image from "next/image";
import {
  Copy,
  Filter,
  Package2,
  Pencil,
  Plus,
  Search,
  Trash2,
  TriangleAlert,
  WalletCards,
} from "lucide-react";
import { toast } from "sonner";

import {
  AdminMetricCard,
  AdminPageHeader,
  AdminSectionHeading,
  AdminSurface,
} from "./admin-primitives";
import { ProductDialog } from "./product-dialog";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "~/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { api, type RouterOutputs } from "~/trpc/react";
import {
  formatCurrency,
  formatNumber,
  getInventoryTone,
  getStatusTone,
} from "../_lib/format";

type ProductItem = RouterOutputs["catalog"]["listProducts"]["items"][number];

export function ProductsAdminView() {
  const utils = api.useUtils();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("5");
  const [searchInput, setSearchInput] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [status, setStatus] = useState<"all" | "active" | "draft" | "archived">(
    "all",
  );
  const [stockStatus, setStockStatus] = useState<
    "all" | "in-stock" | "low-stock" | "out-of-stock"
  >("all");
  const deferredSearch = useDeferredValue(searchInput);

  const categoriesQuery = api.catalog.listCategories.useQuery();
  const metricsQuery = api.catalog.getDashboardMetrics.useQuery();
  const productsQuery = api.catalog.listProducts.useQuery(
    {
      page,
      pageSize: Number(pageSize),
      search: deferredSearch,
      categoryId: categoryId === "all" ? null : Number(categoryId),
      status,
      stockStatus,
    },
    {
      placeholderData: (previousData) => previousData,
    },
  );

  const invalidateCatalog = async () => {
    await Promise.all([
      utils.catalog.listProducts.invalidate(),
      utils.catalog.listCategories.invalidate(),
      utils.catalog.getDashboardMetrics.invalidate(),
      utils.catalog.getFeaturedProducts.invalidate(),
      utils.catalog.listLowStockProducts.invalidate(),
    ]);
  };

  const upsertMutation = api.catalog.upsertProduct.useMutation({
    onSuccess: async (result) => {
      await invalidateCatalog();
      setDialogOpen(false);
      setEditingProduct(null);
      toast.success(
        result.mode === "created"
          ? "Producto creado correctamente."
          : "Producto actualizado correctamente.",
      );
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const duplicateMutation = api.catalog.duplicateProduct.useMutation({
    onSuccess: async () => {
      await invalidateCatalog();
      toast.success("Duplicamos el producto y lo dejamos como borrador.");
    },
    onError: (error) => toast.error(error.message),
  });

  const deleteMutation = api.catalog.deleteProduct.useMutation({
    onSuccess: async () => {
      await invalidateCatalog();
      toast.success("Producto eliminado.");
    },
    onError: (error) => toast.error(error.message),
  });

  const metrics = metricsQuery.data ?? {
    totalProducts: 0,
    inStock: 0,
    lowStock: 0,
    featuredProducts: 0,
    inventoryValueInCents: 0,
    stockCoverageRate: 0,
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Productos"
        description="Gestiona el catalogo de productos de tu tienda, controla precios y sigue el pulso del stock desde un solo lugar."
        action={
          <Button
            className="h-11 rounded-2xl px-5 text-sm font-semibold shadow-[0_16px_30px_-18px_rgba(42,122,181,0.7)]"
            onClick={() => {
              setEditingProduct(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="size-4" />
            Agregar producto
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <AdminMetricCard
          icon={Package2}
          label="Total productos"
          value={formatNumber(metrics.totalProducts)}
          hint={`${formatNumber(metrics.featuredProducts)} destacados`}
          accent="blue"
        />
        <AdminMetricCard
          icon={WalletCards}
          label="En stock"
          value={formatNumber(metrics.inStock)}
          hint={`${metrics.stockCoverageRate}% del total activo`}
          accent="green"
        />
        <AdminMetricCard
          icon={TriangleAlert}
          label="Stock bajo"
          value={formatNumber(metrics.lowStock)}
          hint="Requieren reposicion"
          accent="amber"
        />
        <AdminMetricCard
          icon={WalletCards}
          label="Valor inventario"
          value={formatCurrency(metrics.inventoryValueInCents)}
          hint="Capital valorizado"
          accent="violet"
        />
      </div>

      <AdminSurface className="space-y-5">
        <AdminSectionHeading
          title="Listado de productos"
          description="Busca, filtra y opera el catalogo sin salir del dashboard."
        />

        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <InputGroup className="h-12 max-w-xl rounded-2xl border-slate-200 bg-white px-1">
            <InputGroupAddon className="pl-3 text-slate-400">
              <Search className="size-4" />
            </InputGroupAddon>
            <InputGroupInput
              value={searchInput}
              onChange={(event) => {
                startTransition(() => {
                  setSearchInput(event.target.value);
                  setPage(1);
                });
              }}
              placeholder="Buscar productos..."
              className="h-10 px-1"
            />
          </InputGroup>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Select
              value={categoryId}
              onValueChange={(value) => {
                startTransition(() => {
                  setCategoryId(value);
                  setPage(1);
                });
              }}
            >
              <SelectTrigger className="h-12 w-full rounded-2xl border-slate-200 bg-white px-4 sm:min-w-56">
                <SelectValue placeholder="Todas las categorias" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorias</SelectItem>
                {categoriesQuery.data?.map((category) => (
                  <SelectItem key={category.id} value={String(category.id)}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={status}
              onValueChange={(value: "all" | "active" | "draft" | "archived") => {
                startTransition(() => {
                  setStatus(value);
                  setPage(1);
                });
              }}
            >
              <SelectTrigger className="h-12 w-full rounded-2xl border-slate-200 bg-white px-4 sm:min-w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Estado</SelectItem>
                <SelectItem value="active">Activos</SelectItem>
                <SelectItem value="draft">Borradores</SelectItem>
                <SelectItem value="archived">Archivados</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={stockStatus}
              onValueChange={(
                value: "all" | "in-stock" | "low-stock" | "out-of-stock",
              ) => {
                startTransition(() => {
                  setStockStatus(value);
                  setPage(1);
                });
              }}
            >
              <SelectTrigger className="h-12 w-full rounded-2xl border-slate-200 bg-white px-4 sm:min-w-44">
                <Filter className="mr-2 size-4 text-slate-400" />
                <SelectValue placeholder="Filtros" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="in-stock">En stock</SelectItem>
                <SelectItem value="low-stock">Stock bajo</SelectItem>
                <SelectItem value="out-of-stock">Sin stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-slate-200">
          <Table className="bg-white">
            <TableHeader className="bg-slate-50/80">
              <TableRow className="hover:bg-slate-50/80">
                <TableHead className="h-12 px-5 text-sm font-semibold text-slate-500">
                  Producto
                </TableHead>
                <TableHead className="px-5 text-sm font-semibold text-slate-500">
                  Categoria
                </TableHead>
                <TableHead className="px-5 text-sm font-semibold text-slate-500">
                  Precio
                </TableHead>
                <TableHead className="px-5 text-sm font-semibold text-slate-500">
                  Stock
                </TableHead>
                <TableHead className="px-5 text-sm font-semibold text-slate-500">
                  Estado
                </TableHead>
                <TableHead className="px-5 text-right text-sm font-semibold text-slate-500">
                  Acciones
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productsQuery.data?.items.map((product) => {
                const stockTone = getInventoryTone(
                  product.stock,
                  product.lowStockThreshold,
                );
                const statusTone = getStatusTone(product.status);

                return (
                  <TableRow key={product.id} className="hover:bg-slate-50/60">
                    <TableCell className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <div className="relative size-16 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                          <Image
                            src={product.imageUrl || "/products/mate-ceramica.png"}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-contain p-2"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[15px] font-semibold text-slate-950">
                            {product.name}
                          </p>
                          <p className="text-sm text-slate-500">SKU: {product.sku}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-5 py-4 text-[15px] text-slate-500">
                      {product.category.name}
                    </TableCell>
                    <TableCell className="px-5 py-4 text-[15px] text-slate-600">
                      {formatCurrency(product.priceInCents)}
                    </TableCell>
                    <TableCell className="px-5 py-4">
                      <span
                        className={`text-[15px] font-semibold ${
                          product.stock <= product.lowStockThreshold
                            ? "text-amber-600"
                            : "text-emerald-600"
                        }`}
                      >
                        {formatNumber(product.stock)}
                      </span>
                    </TableCell>
                    <TableCell className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge
                          variant="outline"
                          className={`h-8 rounded-full px-3 text-sm font-medium ${stockTone.className}`}
                        >
                          {stockTone.label}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={`h-8 rounded-full px-3 text-sm font-medium ${statusTone.className}`}
                        >
                          {statusTone.label}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="icon-sm"
                          className="rounded-xl border-slate-200 bg-white text-slate-500"
                          onClick={() => {
                            setEditingProduct(product);
                            setDialogOpen(true);
                          }}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          className="rounded-xl border-slate-200 bg-white text-slate-500"
                          onClick={() => duplicateMutation.mutate({ id: product.id })}
                          disabled={duplicateMutation.isPending}
                        >
                          <Copy className="size-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon-sm"
                          className="rounded-xl border-red-200 bg-white text-red-500 hover:bg-red-50 hover:text-red-600"
                          onClick={() => {
                            if (
                              window.confirm(
                                `Vas a eliminar "${product.name}". Esta accion no se puede deshacer.`,
                              )
                            ) {
                              deleteMutation.mutate({ id: product.id });
                            }
                          }}
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {productsQuery.data?.items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="px-5 py-12 text-center text-sm text-slate-500">
                    No encontramos productos para esos filtros.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-slate-500">
            Mostrando{" "}
            {productsQuery.data?.total
              ? `${(page - 1) * Number(pageSize) + 1} a ${Math.min(
                  page * Number(pageSize),
                  productsQuery.data.total,
                )}`
              : "0"}{" "}
            de {formatNumber(productsQuery.data?.total ?? 0)} productos
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                className="rounded-2xl border-slate-200 bg-white px-4"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
              >
                Anterior
              </Button>
              {Array.from(
                { length: productsQuery.data?.pageCount ?? 1 },
                (_, index) => index + 1,
              )
                .slice(0, 5)
                .map((pageNumber) => (
                  <Button
                    key={pageNumber}
                    variant={pageNumber === page ? "default" : "outline"}
                    className="size-10 rounded-2xl border-slate-200"
                    onClick={() => setPage(pageNumber)}
                  >
                    {pageNumber}
                  </Button>
                ))}
              <Button
                variant="outline"
                className="rounded-2xl border-slate-200 bg-white px-4"
                onClick={() =>
                  setPage((current) =>
                    Math.min(productsQuery.data?.pageCount ?? current, current + 1),
                  )
                }
                disabled={page >= (productsQuery.data?.pageCount ?? 1)}
              >
                Siguiente
              </Button>
            </div>

            <Select
              value={pageSize}
              onValueChange={(value) => {
                startTransition(() => {
                  setPageSize(value);
                  setPage(1);
                });
              }}
            >
              <SelectTrigger className="h-11 rounded-2xl border-slate-200 bg-white px-4 sm:min-w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 por pagina</SelectItem>
                <SelectItem value="10">10 por pagina</SelectItem>
                <SelectItem value="15">15 por pagina</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </AdminSurface>

      <ProductDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            setEditingProduct(null);
          }
        }}
        categories={categoriesQuery.data ?? []}
        product={editingProduct}
        isPending={upsertMutation.isPending}
        onSubmit={async (values) => {
          await upsertMutation.mutateAsync(values);
        }}
      />
    </div>
  );
}
