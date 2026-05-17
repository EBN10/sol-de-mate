"use client";

import Image from "next/image";
import { AlertTriangle, Boxes, DollarSign, Package2, Star } from "lucide-react";

import {
  AdminMetricCard,
  AdminPageHeader,
  AdminSectionHeading,
  AdminSurface,
} from "./admin-primitives";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { api } from "~/trpc/react";
import { formatCurrency, formatNumber, getInventoryTone } from "../_lib/format";

export function DashboardOverview() {
  const metricsQuery = api.catalog.getDashboardMetrics.useQuery();
  const lowStockQuery = api.catalog.listLowStockProducts.useQuery();
  const featuredQuery = api.catalog.getFeaturedProducts.useQuery();
  const categoriesQuery = api.catalog.listCategories.useQuery();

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
        title="Dashboard"
        description="Una vista general del catalogo interno para controlar inventario, surtido y prioridades del equipo."
        action={
          <Button className="h-11 rounded-2xl px-5 text-sm font-semibold shadow-[0_16px_30px_-18px_rgba(42,122,181,0.7)]">
            Actualizar resumen
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-4">
        <AdminMetricCard
          icon={Package2}
          label="Total productos"
          value={formatNumber(metrics.totalProducts)}
          hint={`${formatNumber(metrics.featuredProducts)} destacados en vidriera`}
          accent="blue"
        />
        <AdminMetricCard
          icon={Boxes}
          label="En stock"
          value={formatNumber(metrics.inStock)}
          hint={`${metrics.stockCoverageRate}% del catalogo activo`}
          accent="green"
        />
        <AdminMetricCard
          icon={AlertTriangle}
          label="Stock bajo"
          value={formatNumber(metrics.lowStock)}
          hint="Requieren atencion prioritaria"
          accent="amber"
        />
        <AdminMetricCard
          icon={DollarSign}
          label="Valor inventario"
          value={formatCurrency(metrics.inventoryValueInCents)}
          hint="Capital valorizado"
          accent="violet"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <AdminSurface className="space-y-5">
          <AdminSectionHeading
            title="Productos con prioridad"
            description="Items que conviene reponer primero para no perder profundidad de catalogo."
          />
          <div className="space-y-3">
            {lowStockQuery.data?.map((product) => {
              const tone = getInventoryTone(product.stock, product.lowStockThreshold);

              return (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative size-16 overflow-hidden rounded-2xl bg-white">
                      <Image
                        src={product.imageUrl || "/products/mate-ceramica.png"}
                        alt={product.name}
                        fill
                        sizes="64px"
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">{product.category.name}</p>
                      <h3 className="text-lg font-semibold text-slate-950">
                        {product.name}
                      </h3>
                      <p className="text-sm text-slate-500">SKU {product.sku}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={`h-8 rounded-full px-3 text-sm font-medium ${tone.className}`}
                    >
                      {tone.label}
                    </Badge>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Stock actual</p>
                      <p className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">
                        {formatNumber(product.stock)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            {lowStockQuery.data?.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-slate-200 bg-slate-50/70 p-6 text-sm text-slate-500">
                No hay productos comprometidos por stock bajo.
              </div>
            ) : null}
          </div>
        </AdminSurface>

        <div className="space-y-6">
          <AdminSurface className="space-y-4">
            <AdminSectionHeading
              title="Categorias activas"
              description="Lectura rapida del surtido actual."
            />
            <div className="space-y-3">
              {categoriesQuery.data?.slice(0, 4).map((category) => (
                <div
                  key={category.id}
                  className="rounded-[22px] border border-slate-200 bg-white px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="block size-3 rounded-full"
                        style={{ backgroundColor: category.accentColor }}
                      />
                      <div>
                        <p className="font-medium text-slate-950">{category.name}</p>
                        <p className="text-sm text-slate-500">
                          {formatNumber(category.productCount)} productos
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-slate-500">
                      {formatCurrency(category.inventoryValueInCents)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AdminSurface>

          <AdminSurface className="space-y-4">
            <AdminSectionHeading
              title="Selecciones destacadas"
              description="Productos marcados para empuje comercial."
            />
            <div className="space-y-3">
              {featuredQuery.data?.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 rounded-[22px] border border-slate-200 bg-slate-50/80 p-4"
                >
                  <div className="relative size-14 overflow-hidden rounded-2xl bg-white">
                    <Image
                      src={product.imageUrl || "/products/mate-ceramica.png"}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-medium text-slate-950">
                        {product.name}
                      </p>
                      <Star className="size-4 fill-amber-400 text-amber-400" />
                    </div>
                    <p className="text-sm text-slate-500">{product.category.name}</p>
                  </div>
                  <p className="text-sm font-semibold text-slate-950">
                    {formatCurrency(product.priceInCents)}
                  </p>
                </div>
              ))}
            </div>
          </AdminSurface>
        </div>
      </div>
    </div>
  );
}
