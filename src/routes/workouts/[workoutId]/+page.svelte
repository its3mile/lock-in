<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<section>
	<ul class="list rounded-box bg-base-100 shadow-md">
		{#each data.exercises as exercise (exercise.id)}
			<li class="list-row">
				<div>
					<div>{exercise.name}</div>
					<div class="text-xs font-semibold uppercase opacity-60"></div>
				</div>
				<p class="list-col-wrap text-xs">{exercise.description}</p>
			</li>
		{/each}
	</ul>
</section>
