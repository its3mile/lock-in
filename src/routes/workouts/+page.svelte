<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let search = $state('');
</script>

<h1>Workouts</h1>

<form method="POST" action="?/create">
	{#if form?.message}<p>{form.message}</p>{/if}
	{#if form?.success}<p>{form.workoutName} created</p>{/if}

	<label>Name: <input name="name" required maxlength="32" /></label>
	<label>Find exercises: <input type="search" bind:value={search} /></label>

	<div class="exercises">
		{#each data.exercises as exercise}
			<label hidden={!exercise.name.toLowerCase().includes(search.toLowerCase())}>
				<input type="checkbox" name="exerciseId" value={exercise.id} />
				{exercise.name}
			</label>
		{/each}
	</div>

	<button>Create workout</button>
</form>

<table>
	<tbody>
		{#each data.workouts as row}
			<tr><td>{row.workout}</td><td>{row.exercise}</td></tr>
		{/each}
	</tbody>
</table>

<style>
	.exercises {
		height: 300px;
		overflow-y: auto;
	}
	.exercises label:not([hidden]) {
		display: block;
	}
</style>