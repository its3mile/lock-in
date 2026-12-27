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
	<nav class="navbar bg-base-200">
		<a class="btn btn-ghost text-xl" href="/">Lock In</a>
		<ul class="menu menu-horizontal">
			<li><a href="/plans">Plans</a></li>
			<li><a href="/workouts">Workouts</a></li>
			<li><a href="/activities">Activities</a></li>
			<li><a href="/exercises">Exercises</a></li>
		</ul>
	</nav>

	<main class="flex-1 p-4">
		{@render children()}
	</main>

	<footer class="border-t border-base-300 p-4 text-sm opacity-60">Lock In</footer>
</div>
