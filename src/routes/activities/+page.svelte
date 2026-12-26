<script lang="ts">
    import type {PageProps} from './$types';
    let {data} = $props();
</script>


{#snippet table(title: string, rows: Record<string, unknown>[])}
    <h2>{title} ({rows.length})</h2>
    <table>
        <thead>
            <tr>
                {#each Object.keys(rows[0] ?? {}) as column}
                    <th>{column}</th>
                {/each}
            </tr>
        </thead>
        <tbody>
            {#each rows as row}
                <tr>
                    {#each Object.values(row) as value}
                        <td>{value}</td>
                    {/each}
                </tr>
            {:else}
                <tr><td>No Rows</td></tr>
            {/each}
        </tbody>
    </table>
{/snippet}

{@render table('Activities', data.activities)}

<style>
	table {
		border-collapse: collapse;
	}
	th,
	td {
		border: 1px solid #ccc;
		padding: 0.25rem 0.5rem;
		text-align: left;
	}
</style>