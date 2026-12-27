<script lang="ts">
	import type { PageProps } from './$types';
	import type { PlacedWorkout } from './schema.ts';
	import { untrack } from 'svelte';

	type FloatingWorkout = Omit<PlacedWorkout, 'day'> & { day: number | null };

	let { data, form }: PageProps = $props();

	// [1, 2, 3, ...] up to the plan's period
	const days = $derived(Array.from({ length: data.plan.period }, (_, i) => i + 1));

	// workouts that have been placed on the grid
	let placedWorkouts = $state<PlacedWorkout[]>(untrack(() => data.placedWorkouts));
	
	// the workout being dragged: day is null if it came from the tray
	let floatingWorkout: FloatingWorkout | null = null;

	function findWorkout(id: string) {
		return data.workouts.find((workout) => workout.id === id);
	}

	function dropOnDay(day: number) {
		if (floatingWorkout === null) return;

		if (floatingWorkout.day === null) {
			// from the tray: add it
			placedWorkouts.push({ ...floatingWorkout, day });
		} else {
			// from the grid: floatingWorkout is the placed item itself, so just move it
			floatingWorkout.day = day;
		}

		floatingWorkout = null;
	}

	function remove(id: string) {
		placedWorkouts = placedWorkouts.filter((item) => item.id !== id);
	}
</script>

<!-- the inside of a card, shared by the tray and the grid -->
{#snippet workoutDetails(workout: ReturnType<typeof findWorkout>)}
	<h5 class="mb-2 text-xl font-semibold text-slate-800">{workout?.name ?? 'Unknown workout'}</h5>
	<p class="leading-normal font-light text-slate-600">
		{workout?.description || 'This is the workout description.'}
	</p>
{/snippet}

<section>
	<!-- plan title -->
	<div class="flex items-center justify-between">
		<h2 class="text-2xl font-bold">{data.plan.name}</h2>
		<p class="text-sm text-gray-500">{data.plan.createdAt}</p>
	</div>

	<!-- workout tray -->
	{#each data.workouts as workout (workout.id)}
		<div
			class="my-1 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
			role="group"
			aria-label={workout.name}
			draggable="true"
			ondragstart={() => {
				floatingWorkout = { id: crypto.randomUUID(), workoutId: workout.id, day: null };
			}}
		>
			{@render workoutDetails(workout)}
		</div>
	{/each}

	<!-- workout grid (column per day) -->
	<div class="grid grid-flow-col auto-cols-[minmax(14rem,1fr)] gap-2 overflow-x-auto">
		{#each days as day (day)}
			<div
				class="my-1 min-h-24 rounded-lg border border-slate-200 bg-white p-2 shadow-sm"
				role="group"
				aria-label="Day {day}"
				ondragover={(e) => e.preventDefault()}
				ondrop={(e) => {
					e.preventDefault();
					dropOnDay(day);
				}}
			>
				<div class="border-b border-slate-200 pb-2 text-sm font-medium text-slate-600">
					Day {day}
				</div>

				<!-- placed workouts for this day -->
				{#each placedWorkouts.filter((p) => p.day === day) as p (p.id)}
					<div
						class="relative my-1 rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:border-slate-300 hover:shadow-md"
						role="group"
						aria-label="Placed workout"
						draggable="true"
						ondragstart={() => {
							floatingWorkout = p;
						}}
					>
						{@render workoutDetails(findWorkout(p.workoutId))}
						<button
							class="absolute top-2 right-2 rounded-full bg-red-500 px-2 py-1 text-white"
							title="Remove"
							onclick={() => remove(p.id)}
						>
							×
						</button>
					</div>
				{/each}
			</div>
		{/each}
	</div>

	<!-- save button -->
	<form method="POST" action="?/save" class="mt-4 flex items-center justify-end gap-4">
		{#if form?.message}
			<p class={form.success ? 'text-green-600' : 'text-red-600'}>{form.message}</p>
		{/if}
		<input type="hidden" name="workoutPlaced" value={JSON.stringify(placedWorkouts)} />
		<button class="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">Save Plan</button>
	</form>
</section>