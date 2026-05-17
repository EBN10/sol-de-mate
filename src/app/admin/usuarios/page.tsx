import { AdminModulePlaceholder } from "../_components/admin-primitives";

export default function AdminUsersPage() {
  return (
    <AdminModulePlaceholder
      title="Usuarios"
      description="La ruta esta resuelta para sumar permisos y roles del staff cuando definamos el flujo de acceso final del equipo."
      eyebrow="Accesos internos"
      bullets={[
        "Roles de administrador, catalogo y soporte",
        "Bitacora de acciones sobre productos",
        "Invitaciones y gestion de sesiones",
      ]}
    />
  );
}
