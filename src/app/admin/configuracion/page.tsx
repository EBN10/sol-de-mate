import { AdminModulePlaceholder } from "../_components/admin-primitives";

export default function AdminSettingsPage() {
  return (
    <AdminModulePlaceholder
      title="Configuracion"
      description="La vista queda reservada para reglas del negocio, branding interno y parametros de inventario cuando terminemos el circuito operativo."
      eyebrow="Panel operativo"
      bullets={[
        "Umbrales por defecto para stock bajo",
        "Datos fiscales, moneda y preferencias",
        "Integraciones de correo y alertas",
      ]}
    />
  );
}
