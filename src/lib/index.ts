// place files you want to import through the `#lib` alias in this folder.
export { default as About } from './components/sections/About.svelte';
export { default as Archive } from './components/sections/Archive.svelte';
export { default as Footer } from './components/sections/Footer.svelte';
export { default as Header } from './components/sections/Header.svelte';
export { default as Languages } from './components/sections/Languages.svelte';
export { default as Links } from './components/sections/Links.svelte';
export { default as Projects } from './components/sections/Projects.svelte';
export { default as Writing } from './components/sections/Writing.svelte';

export { default as Button } from './components/parts/Button.svelte';
export { default as Icon } from './components/parts/Icon.svelte';
export { default as ProjectCard } from './components/parts/ProjectCard.svelte';
export { default as SectionTitle } from './components/parts/SectionTitle.svelte';
export { default as TagList } from './components/parts/TagList.svelte';
export { default as ThemeToggle } from './components/parts/ThemeToggle.svelte';

export { icons, type IconName } from './icons';
export { blogUrl, posts, type Post } from './data/blog';
export { navigation, type NavItem } from './data/navigation';
export { email, socialLinks, type SocialLink } from './data/links';
export type { LanguageShare, LanguageStats } from './data/languages';
export { projects, getProjects, type Project, type ProjectData } from './data/projects';
