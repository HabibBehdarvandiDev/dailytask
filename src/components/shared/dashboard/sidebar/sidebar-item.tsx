import Link from "next/link";
import { SidebarLink } from "@/types/dashboard/sidebar";

interface SidebarItemProps {
  link: SidebarLink;
  path: string;
}

export default function SidebarItem({ link, path }: SidebarItemProps) {
  const isActive = link.href && path.startsWith(link.href);

  return (
    <Link
      href={link.href!}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
        isActive
          ? "text-primary-foreground bg-primary"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      }`}
    >
      {link.icon} {link.title}
    </Link>
  );
}
