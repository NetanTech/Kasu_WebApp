import { AiBrain, Cash2, DashbaordCircle, DatabaseSync, DirectboxDefault, Messages, MoneySend, Note, Profile2User, Settings2 } from "@/app/components/svgs/sidebar";

export const navigation = [
    {
        title: "Dashboard",
        item: [
            {
                label: 'Dashboard',
                href: '/dashboard',
                icon: DashbaordCircle
            }
        ]
    },
    {
        title: 'Ask Kasu',
        item: [
            {
                label: 'Ask Kasu',
                href: "/ask-kasu",
                icon: AiBrain
            }
        ]
    },
    {
        title: 'Sales',
        item: [
            {
                label: 'Sales',
                href: '/sales',
                icon: Messages,
            }
        ]
    },
    {
        title: 'Expenses',
        item: [
            {
                label: 'Expenses',
                href: '/expenses',
                icon: MoneySend,
            }
        ]
    },
    {
        title: 'Inventory',
        item: [
            {
                label: 'Inventory',
                href: '/inventory',
                icon: DirectboxDefault,
            }
        ]
    },
    {
        title: 'Customers',
        item: [
            {
                label: 'Customers',
                href: '/customers',
                icon: Profile2User
            }
        ]
    },
    {
        title: 'Cash Flow',
        item: [
            {
                label: 'Cash Flow',
                href: '/cash-flow',
                icon: Cash2
            }
        ]
    },
    {
        title: 'Reports',
        item: [
            {
                label: 'Reports',
                href: '/reports',
                icon: Note
            }
        ]
    },
    {
        title: 'Data Sources',
        item: [
            {
                label: 'Data Sources',
                href: '/data-sources',
                icon: DatabaseSync
            }
        ]
    },
    {
        title: 'Settings',
        item: [
            {
                label: 'Settings',
                href: '/settings',
                icon: Settings2
            }
        ]
    }
]