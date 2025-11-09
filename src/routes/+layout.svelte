<script lang="ts">
	import favicon from '$lib/assets/favicon.svg?url';
	import style from 'bootstrap/dist/css/bootstrap.min.css?url';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link href={style} rel="stylesheet" />
</svelte:head>
<div class="container">
	{@render children()}
</div>
