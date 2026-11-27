export interface NavItem {
	id: string; // section id, also the anchor: #about
	label: string; // shown text: about
}

export const navigation: NavItem[] = [
	{ id: 'about', label: 'about' },
	{ id: 'projects', label: 'projects' },
	{ id: 'languages', label: 'languages' },
	{ id: 'writing', label: 'writing' },
	{ id: 'contact', label: 'contact' }
];
