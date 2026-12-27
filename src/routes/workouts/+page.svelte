<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let search = $state('');
	let selected = $state<string[]>([]);
</script>

<h1 class="mb-4 text-2xl font-bold">Workouts ({data.workouts.length})</h1>

<form
	method="POST"
	action="?/create"
	class="mb-6 rounded-box border border-base-300 bg-base-100 p-4"
>
	{#if form?.message}
		<p class="mb-4 alert alert-error" role="alert">{form.message}</p>
	{/if}
	{#if form?.success}
		<p class="mb-4 alert alert-success" role="status">{form.workoutName} created</p>
	{/if}

	<div class="flex flex-wrap items-end gap-4">
		<label class="flex flex-col gap-1">
			<span class="text-sm font-medium">Workout name</span>
			<input type="text" name="name" class="input" placeholder="Upper A" required maxlength="32" />
		</label>
		<label class="flex flex-col gap-1">
			<span class="text-sm font-medium">Find exercises</span>
			<input
				type="search"
				class="input"
				placeholder="Search"
				bind:value={search}
				onkeydown={(e) => {
					// stop Enter from submitting the form while searching
					if (e.key === 'Enter') e.preventDefault();
				}}
			/>
		</label>
		<button class="btn btn-primary">Create workout</button>
	</div>

	<p class="mt-4 mb-2 text-sm">{selected.length} selected</p>
	<div class="h-72 overflow-y-auto rounded-box border border-base-300 p-2">
		{#each data.exercises as exercise (exercise.id)}
			<label
				class="flex items-center gap-2 p-1"
				hidden={!exercise.name.toLowerCase().includes(search.toLowerCase())}
			>
				<input
					type="checkbox"
					name="exerciseId"
					class="checkbox checkbox-sm"
					value={exercise.id}
					bind:group={selected}
				/>
				{exercise.name}
			</label>
		{/each}
	</div>
</form>

<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
	{#each data.workouts as workout (workout.id)}
		<a
			href={resolve('/workouts/[workoutId]', { workoutId: workout.id })}
			class="card border border-base-300 bg-base-100 transition-shadow hover:shadow-md"
		>
			<div class="card-body">
				<h2 class="card-title">{workout.name}</h2>
				<div class="flex flex-wrap gap-1">
					{#each workout.exercises as exercise (exercise.id)}
						<span class="badge badge-outline badge-sm">{exercise.name}</span>
					{/each}
				</div>
			</div>
		</a>
	{:else}
		<p>No workouts yet. Create your first one above.</p>
	{/each}
</div>
