<script lang="ts">
    import type {PageProps} from './$types';
    let props: PageProps = $props();
</script>

<p>The first exercise is: {JSON.stringify(props.data.exercises[0])}</p>