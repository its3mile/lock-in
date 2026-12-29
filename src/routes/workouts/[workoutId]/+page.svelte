<script lang="ts">
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let search = $state('');

	// start with the workout's current exercises ticked
	let selectedIds = $state(untrack(() => data.workoutExercises.map((exercise) => exercise.id)));
</script>

<div class="mb-4 flex items-center justify-between">
	<h1 class="text-2xl font-bold">{data.workout.name}</h1>
	<button class="btn btn-primary" popovertarget="edit-workout-modal">Edit</button>
</div>

<ul class="list rounded-box border border-base-300 bg-base-100">
	{#each data.workoutExercises as exercise (exercise.id)}
		<li class="list-row">
			<div class="font-semibold">{exercise.name}</div>
			<p class="list-col-wrap text-xs whitespace-pre-line">{exercise.description}</p>
		</li>
	{/each}
</ul>

<div class="modal" id="edit-workout-modal" popover>
	<div class="modal-box">
		<h2 class="mb-4 text-lg font-bold">Edit {data.workout.name}</h2>

		<form
			method="POST"
			action="?/replaceExercises"
			class="flex flex-col gap-4"
			{@attach enhance(() => {
				// keep the ticks after saving, instead of resetting the form
				return ({ update }) => update({ reset: false });
			})}
		>
			{#if form?.message}
				<p class={['alert', form.success ? 'alert-success' : 'alert-error']} role="status">
					{form.message}
				</p>
			{/if}

			<!-- Exercise Search/filter -->
			<label class="flex flex-col gap-1">
				<span class="text-sm font-medium">Exercises ({selectedIds.length} selected)</span>
				<input
					type="search"
					class="input w-full"
					placeholder="Search"
					bind:value={search}
					onkeydown={(e) => {
						// stop Enter from submitting the form while searching
						if (e.key === 'Enter') e.preventDefault();
					}}
				/>
			</label>

			<!-- Exercise List Checkboxes -->
			<div class="h-60 overflow-y-auto rounded-box border border-base-300 p-2">
				{#each data.allExercises as exercise (exercise.id)}
					<label
						class="flex items-center gap-2 p-1"
						hidden={!exercise.name.toLowerCase().includes(search.toLowerCase())}
					>
						<input
							type="checkbox"
							name="exerciseId"
							class="checkbox checkbox-sm"
							value={exercise.id}
							bind:group={selectedIds}
						/>
						{exercise.name}
					</label>
				{/each}
			</div>

			<!-- Buttons -->
			<div class="modal-action mt-0">
				<button
					type="button"
					class="btn"
					popovertarget="edit-workout-modal"
					popovertargetaction="hide"
				>
					Dismiss
				</button>
				<button class="btn btn-primary">Update</button>
			</div>
		</form>
	</div>
</div>
