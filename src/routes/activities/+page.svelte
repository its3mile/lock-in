<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let search = $state('');
	const filtered = $derived(
		data.activities.filter((activity) => activity.name.toLowerCase().includes(search.toLowerCase()))
	);
</script>

<div class="overflow-x-auto rounded-box border border-base-300">
	<table class="table table-zebra table-sm">
		<thead>
			<tr>
				<th>Name</th>
			</tr>
		</thead>
		<tbody>
			{#each filtered as activity (activity.id)}
				<tr>
					<td>{activity.name}</td>
				</tr>
			{:else}
				<tr>
					<td>No activities found</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
