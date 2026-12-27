<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<nav class="flex gap-4 border-b border-slate-200 p-4">
		<a href="/">Lock In</a>
		<a href="/plans">Plans</a>
		<a href="/workouts">Workouts</a>
		<a href="/exercises">Exercises</a>
	</nav>

	<main class="flex-1 p-4">
		{@render children()}
	</main>

	<footer class="border-t border-slate-200 p-4 text-sm text-slate-500">Lock In</footer>
</div>