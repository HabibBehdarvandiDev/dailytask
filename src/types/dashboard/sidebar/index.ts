export type SidebarLink = {
    title: string;
    href?: string;
    icon?: React.ReactNode;
    children?: SidebarLink[];
};
