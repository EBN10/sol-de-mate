import { AdminModulePlaceholder } from "../_components/admin-primitives";

export default function AdminReportsPage() {
  return (
    <AdminModulePlaceholder
      title="Reportes"
      description="La estructura del panel ya contempla esta vista para performance comercial e inventario, pero la alimentamos cuando entren ventas reales."
      eyebrow="Listo para crecer"
      bullets={[
        "Lectura de rotacion por categoria",
        "Alertas de stock e inmovilizado",
        "Comparativas por periodo y producto",
      ]}
    />
  );
}
