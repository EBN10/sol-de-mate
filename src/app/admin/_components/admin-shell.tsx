"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  ChevronDown,
  Home,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  Tags,
  UserRound,
  Users,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "~/components/ui/sidebar";

const navigation = [
  {
    label: "GENERAL",
    items: [
      { href: "/admin", label: "Dashboard", icon: Home, exact: true },
      { href: "/admin/productos", label: "Productos", icon: Package },
      { href: "/admin/categorias", label: "Categorias", icon: Tags },
      { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingBag },
      { href: "/admin/clientes", label: "Clientes", icon: Users },
      { href: "/admin/reportes", label: "Reportes", icon: BarChart3 },
    ],
  },
  {
    label: "CONFIGURACION",
    items: [
      { href: "/admin/configuracion", label: "Configuracion", icon: Settings },
      { href: "/admin/usuarios", label: "Usuarios", icon: UserRound },
    ],
  },
];

function isActiveRoute(pathname: string, href: string, exact = false) {
  if (exact) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({
  children,
  admin,
}: {
  children: React.ReactNode;
  admin: {
    name: string;
    email: string;
    image: string | null;
  };
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider defaultOpen>
      <Sidebar
        collapsible="icon"
        className="border-r border-[#E7ECF3] bg-white/90"
      >
        <SidebarHeader className="px-6 py-5">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/logo-sdm.png"
              alt="Sol de Mate"
              width={172}
              height={44}
              className="h-auto w-[172px]"
              priority
            />
          </Link>
        </SidebarHeader>
        <SidebarContent className="px-4 pb-4">
          {navigation.map((group, groupIndex) => (
            <div key={group.label} className="space-y-3">
              {groupIndex > 0 ? <SidebarSeparator className="my-5" /> : null}
              <SidebarGroup className="p-0">
                <SidebarGroupLabel className="px-2 text-[11px] font-semibold tracking-[0.18em] text-slate-400">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-1.5">
                    {group.items.map((item) => {
                      const active = isActiveRoute(
                        pathname,
                        item.href,
                        item.exact ?? false,
                      );

                      return (
                        <SidebarMenuItem key={item.href}>
                          <SidebarMenuButton
                            asChild
                            isActive={active}
                            tooltip={item.label}
                            className="h-12 rounded-2xl px-4 text-[15px] font-medium text-slate-600 hover:bg-[#F5F8FD] hover:text-slate-950 data-[active=true]:bg-[linear-gradient(90deg,rgba(43,122,181,0.16),rgba(43,122,181,0.04))] data-[active=true]:text-[#1E5F8F] data-[active=true]:shadow-[inset_3px_0_0_0_#2A7AB5]"
                          >
                            <Link href={item.href}>
                              <item.icon className="size-5" strokeWidth={1.9} />
                              <span>{item.label}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </div>
          ))}
        </SidebarContent>
        <SidebarFooter className="px-4 py-4">
          <Button
            variant="ghost"
            className="h-12 justify-start rounded-2xl px-4 text-[15px] font-medium text-slate-500 hover:bg-[#F7F4EE] hover:text-slate-950"
          >
            <LogOut className="size-5" />
            <span>Cerrar sesion</span>
          </Button>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(246,218,173,0.35),transparent_32%),linear-gradient(180deg,#F8F5EF_0%,#F6F8FC_42%,#FFFFFF_100%)]">
        <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="size-10 rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-sm hover:bg-slate-50 hover:text-slate-950" />
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-2xl border border-transparent text-slate-500 hover:border-slate-200 hover:bg-white hover:text-slate-950"
              >
                <Bell className="size-5" />
                <span className="absolute top-2 right-2 flex size-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
                  3
                </span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-left shadow-sm transition hover:border-slate-300">
                    <Avatar size="lg">
                      <AvatarImage src={admin.image ?? undefined} alt={admin.name} />
                      <AvatarFallback>
                        {admin.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden min-w-0 sm:block">
                      <p className="truncate text-sm font-semibold text-slate-950">
                        {admin.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">{admin.email}</p>
                    </div>
                    <ChevronDown className="size-4 text-slate-400" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>Perfil del administrador</DropdownMenuItem>
                  <DropdownMenuItem>Preferencias internas</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-rose-600 focus:text-rose-600">
                    Cerrar sesion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div className="px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
