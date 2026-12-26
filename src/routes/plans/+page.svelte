<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<form method="POST" action="?/create">
    {#if form?.message}<p class="error">{form.message}</p>{/if}
    {#if form?.success}<p>Plan {form?.planName} created successfully!</p>{/if}
    <label>
        Plan Name:
        <input type="text" id="name" name="name" placeholder="Enter plan name" required minlength="3" maxlength="32" />
    </label>
    <label>
        Repitition Period (days):
        <input type="number" id="period" name="period" defaultValue="7" required min="7" max="365" />
    </label>
    <button>Create</button>
</form>


<table>
    <thead>
        <tr>
            <th>Plan Name</th>
            <th>Period</th>
        </tr>
    </thead>
    <tbody>
        {#each data.plans as plan}
            <tr>
                <td><a href="/plans/{plan.id}">{plan.name}</a></td>
                <td>{plan.period} days</td>
            </tr>
        {/each}
    </tbody>
</table>