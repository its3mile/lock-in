<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let search = $state('');
	const filtered = $derived(
		data.exercises.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
	);
</script>

<div class="mb-4 flex items-center justify-between gap-4">
	<h1 class="text-2xl font-bold">Exercises ({filtered.length})</h1>
	<input
		type="search"
		class="input"
		placeholder="Search"
		aria-label="Search exercises"
		bind:value={search}
	/>
</div>

<div class="flex flex-col gap-2">
	{#each filtered as exercise (exercise.id)}
		<details class="collapse-arrow collapse border border-base-300 bg-base-100" name="exercises">
			<summary class="collapse-title">
				<span class="font-semibold">{exercise.name}</span>
				<span class="mt-2 flex flex-wrap gap-1">
					<span class="badge badge-sm badge-neutral">{exercise.equipment}</span>
					{#each exercise.muscles as muscle (muscle.name)}
						<span
							class={[
								'badge badge-sm',
								muscle.role === 'primary' ? 'badge-primary' : 'badge-outline'
							]}
						>
							{muscle.name}
						</span>
					{/each}
				</span>
			</summary>
			<div class="collapse-content whitespace-pre-line">{exercise.description}</div>
		</details>
	{:else}
		<p>No exercises found</p>
	{/each}
</div>
