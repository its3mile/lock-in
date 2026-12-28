<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { data, form }: PageProps = $props();

	let search = $state('');
	let selected = $state<string[]>([]);
</script>

<h1 class="mb-4 text-2xl font-bold">Workouts ({data.workouts.length})</h1>

<!-- The button's popovertarget attribute points to the modal's ID. ID must be unique for each modal -->
<button class="btn btn-primary mb-4" popovertarget="new-workout-modal">Create New Workout</button>

<div class="modal" id="new-workout-modal" popover>
	<div class="modal-box">
		<h2 class="mb-4 text-lg font-bold">New workout</h2>

		<form method="POST" action="?/create" {@attach enhance()} class="flex flex-col gap-4">
			{#if form?.message}
				<p class="alert alert-error" role="alert">{form.message}</p>
			{/if}
			{#if form?.success}
				<p class="alert alert-success" role="status">{form.workoutName} created</p>
			{/if}

			<!-- Activity Dropdown -->
			<label class="flex flex-col gap-1">
				<span class="text-sm font-medium">Activity</span>
				<select name="activityId" class="select w-full">
					{#each data.activities as activity (activity.id)}
						<option value={activity.id}>{activity.name}</option>
					{/each}
				</select>
			</label>

			<!-- Workout Name Input -->
			<label class="flex flex-col gap-1">
				<span class="text-sm font-medium">Workout name</span>
				<input type="text" name="name" class="input w-full" placeholder="Upper" required maxlength="32" />
			</label>

			<!-- Exercise Search/filter -->
			<label class="flex flex-col gap-1">
				<span class="text-sm font-medium">Exercises ({selected.length} selected)</span>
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

			<!-- Buttons -->
			<div class="modal-action mt-0">
				<button type="button" class="btn" popovertarget="new-workout-modal" popovertargetaction="hide">
					Dismiss
				</button>
				<button class="btn btn-primary">Create workout</button>
			</div>
		</form>
	</div>
</div>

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
