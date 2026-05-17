import { AdminModulePlaceholder } from "../_components/admin-primitives";

export default function AdminCustomersPage() {
  return (
    <AdminModulePlaceholder
      title="Clientes"
      description="Dejamos el modulo en su lugar para sumar CRM ligero cuando el flujo de compra publico este conectado."
      eyebrow="Siguiente etapa"
      bullets={[
        "Perfiles de cliente con historial de compras",
        "Segmentacion por frecuencia y ticket promedio",
        "Etiquetas para acciones comerciales y soporte",
      ]}
    />
  );
}
