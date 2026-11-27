<script lang="ts">
	import { SectionTitle } from '#lib';
</script>

<main id="main">
	<!-- Temporary placeholder; will be replaced by the section components. -->
	<SectionTitle
		label="about"
		title="Hi, I'm Your Name."
		id="about-title"
		level={1}
		meta="junior front-end developer"
	/>

	<SectionTitle
		label="projects"
		title="Selected work"
		id="projects-title"
		meta="4 featured · 15 total"
	/>

	<SectionTitle label="links" title="Find me online" id="links-title" size="h3" />
</main>

<style>
    main {
        /* --_label-color: red; */
    }
</style>