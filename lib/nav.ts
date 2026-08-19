/**
 * Primary navigation. Edit this array to change the header/footer menus.
 * Order here is the order shown in the nav.
 */
export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Feed", href: "/feed" },
  { label: "Show Feed", href: "/show-feed" },
  { label: "Supplements", href: "/supplements" },
  { label: "Show Supplies", href: "/show-supplies" },
  { label: "Oil Pipe & Fencing", href: "/oil-pipe-fencing" },
  { label: "Winners", href: "/winners" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * The prominent action button in the header.
 * Today it points to the Products page ("View Products").
 * LATER: when the pickup-order system is ready, change this to
 *   { label: "Order for Pickup", href: "/order" }
 * and nothing else in the header needs to change.
 */
export const primaryAction: NavItem = {
  label: "View Products",
  href: "/products",
};
