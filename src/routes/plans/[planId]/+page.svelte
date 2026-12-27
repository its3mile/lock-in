<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	type Workout = PageProps['data']['workouts'][number];
	let workoutPlaced = $state<{ id: string; day: number, workout: Workout; }[]>([]);
	let workoutInFlight: {id: string, day: number | null, workout: Workout} | null = null;
</script>

<section>
	<!-- plan title -->
	<div class="flex items-center justify-between">
		<h2 class="text-2xl font-bold">{data.plan.name}</h2>
		<p class="text-muted-foreground text-sm">
			{data.plan.createdAt}
		</p>
	</div>

	<!-- workout tray -->
	{#each data.workouts as workout (workout.id)}
		<div
			class="relative my-1 flex w-full flex-col rounded-lg border border-slate-200 bg-white shadow-sm"
			role="group"
			aria-label={workout.id}
			draggable="true"
			ondragstart={() => {
				workoutInFlight = {
					id: crypto.randomUUID(),
					day: null,
					workout: workout
				};
				}}
		>
			<div class="p-4">
				<h5 class="mb-2 text-xl font-semibold text-slate-800">
					{workout.name}
				</h5>
				<p class="leading-normal font-light text-slate-600">{workout?.description || "This is the workout description."}</p>
			</div>
		</div>
	{/each}

	<!-- workout grid (column per day) -->
	<div class="grid grid-flow-col auto-cols-[minmax(14rem,1fr)] gap-2 overflow-x-auto">
		{#each { length: data.plan.period } as _, index (index)}
			<div
				class="relative flex flex-col my-1 bg-white shadow-sm border border-slate-200 rounded-lg"
				role="group"
				aria-label="Day {index + 1}"
				ondragover={(e) => {e.preventDefault()}}
				ondrop={(e) => {
					e.preventDefault();
					
					if (workoutInFlight === null) {
						return;
					};

					if (workoutInFlight.day === null) {
						workoutPlaced.push({ ...workoutInFlight, day: index + 1 });
					} else {
						workoutInFlight.day = index + 1;
					}

					workoutInFlight = null;
				}}
			>
				<div class="mx-3 mb-0 border-b border-slate-200 pt-3 pb-2 px-1">
					<span class="text-sm text-slate-600 font-medium">
						Day {index + 1}
					</span>
				</div>

				<!-- placed workouts for this day -->
				{#each workoutPlaced.filter((p) => {
					return p.day === index + 1;
				}) as p (p.id)}
					<div
						class="relative my-1 flex w-full flex-col rounded-lg border border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:shadow-md"
						role="group"
						aria-label="{p.id}"
						draggable="true"
						ondragstart={() => {
							workoutInFlight = p;
						}}
					>
						<div class="p-4">
							<div>
								<h5 class="mb-2 text-xl font-semibold text-slate-800">
									{p.workout.name}
								</h5>
								<button
									class="absolute top-2 right-2 rounded-full bg-red-500 px-2 py-1 text-white"
									title="Remove"
									onclick={() => {
										workoutPlaced = workoutPlaced.filter((item) => item.id !== p.id);
									}}
								>×</button>
							</div>
							<p class="leading-normal font-light text-slate-600">
								{p.workout?.description || "This is the workout description."}
							</p>
						</div>
					</div>
				{/each}
			</div>
		{/each}
	</div>
</section>
