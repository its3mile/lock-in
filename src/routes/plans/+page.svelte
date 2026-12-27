<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-bold">Plans ({data.plans.length})</h1>

<form
	method="POST"
	action="?/create"
	class="mb-6 rounded-box border border-base-300 bg-base-100 p-4"
>
	{#if form?.message}
		<p class="mb-4 alert alert-error" role="alert">{form.message}</p>
	{/if}
	{#if form?.success}
		<p class="mb-4 alert alert-success" role="status">{form.planName} created</p>
	{/if}

	<div class="flex flex-wrap items-end gap-4">
		<label class="flex flex-col gap-1">
			<span class="text-sm font-medium">Plan name</span>
			<input
				type="text"
				name="name"
				class="input"
				placeholder="Winter"
				required
				minlength="3"
				maxlength="32"
			/>
		</label>
		<label class="flex flex-col gap-1">
			<span class="text-sm font-medium">Period (days)</span>
			<input
				type="number"
				name="period"
				class="input w-28"
				defaultValue="7"
				required
				min="7"
				max="365"
			/>
		</label>
		<button class="btn btn-primary">Create plan</button>
	</div>
</form>

<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
	{#each data.plans as plan (plan.id)}
		<a
			href={resolve('/plans/[planId]', { planId: plan.id })}
			class="card border border-base-300 bg-base-100 transition-shadow hover:shadow-md"
		>
			<div class="card-body">
				<h2 class="card-title">{plan.name}</h2>
				<p><span class="badge badge-sm badge-neutral">{plan.period} days</span></p>
			</div>
		</a>
	{:else}
		<p>No plans yet. Create your first one above.</p>
	{/each}
</div>
