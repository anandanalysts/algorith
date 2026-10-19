export type PageView = 
  | 'home'
  | 'services'
  | 'packages'
  | 'about'
  | 'contact'
  | 'legal'
  | 'technology'
  | 'products'
  | 'solutions';

export interface NavItem {
  id: PageView;
  label: string;
  hash: string;
  badge?: string;
}

/**
 * Exactly the 5 main navigation destinations specified in the Master Prompt:
 * Home, Services, Packages, About, Contact
 * Primary CTA: "Start Your Project"
 * Legal is linked strictly via the footer.
 */
export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', hash: '#' },
  { id: 'services', label: 'Services', hash: '#services' },
  { id: 'packages', label: 'Packages', hash: '#packages' },
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'contact', label: 'Contact', hash: '#contact' },
];
