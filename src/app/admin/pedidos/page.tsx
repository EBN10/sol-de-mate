import { AdminModulePlaceholder } from "../_components/admin-primitives";

export default function AdminOrdersPage() {
  return (
    <AdminModulePlaceholder
      title="Pedidos"
      description="La ruta ya esta preparada dentro del backoffice, pero la dejamos desacoplada hasta conectar ventas reales y checkout."
      eyebrow="En preparacion"
      bullets={[
        "Estado de la orden, seguimiento y fulfillment",
        "Historial de pago y conciliacion",
        "Notas internas para operacion y logistica",
      ]}
    />
  );
}
