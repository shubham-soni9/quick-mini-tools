<script lang="ts">
	import { page } from '$app/stores';
	import { categories, getToolsByCategory } from '$lib/constants';
	import { onMount } from 'svelte';

	let category: any = null;
	let tools: any[] = [];

	onMount(() => {
		const categorySlug = $page.params.category;
		if (categorySlug) {
			category = categories.find(cat => cat.slug === categorySlug);
			
			if (category) {
				tools = getToolsByCategory(categorySlug);
			}
		}
	});
</script>

<svelte:head>
	<title>{category?.name || 'Category'} - Quick Mini Tools</title>
	<meta name="description" content={category?.description || 'Browse tools in this category'} />
</svelte:head>

{#if category}
	<div class="container mx-auto px-4 sm:px-6 py-8">
		<div class="max-w-6xl mx-auto">
			<!-- Header -->
			<div class="text-center mb-12">
				<div class="text-6xl mb-4">{category.icon}</div>
				<h1 class="text-4xl font-bold mb-4">{category.name}</h1>
				<p class="text-xl text-base-content/70 max-w-3xl mx-auto">
					{category.description}
				</p>
			</div>

			<!-- Subcategories -->
			{#if category.subcategories && category.subcategories.length > 0}
				<div class="mb-12">
					<h2 class="text-2xl font-semibold mb-6">Subcategories</h2>
					<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{#each category.subcategories as subcategory}
							<div class="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
								<div class="card-body">
									<div class="flex items-center space-x-3 mb-3">
										<span class="text-2xl">{subcategory.icon}</span>
										<h3 class="card-title text-lg">{subcategory.name}</h3>
									</div>
									<p class="text-base-content/70 text-sm mb-4">
										{subcategory.description}
									</p>
									<div class="card-actions justify-end">
										<a href="/{category.slug}/{subcategory.slug}" class="btn btn-primary btn-sm">
											Browse Tools
										</a>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/if}

			<!-- Tools -->
			<div>
				<h2 class="text-2xl font-semibold mb-6">All Tools</h2>
				{#if tools.length > 0}
					<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{#each tools as tool}
							<div class="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
								<div class="card-body">
									<div class="flex items-center space-x-3 mb-3">
										<span class="text-2xl">{tool.icon}</span>
										<h3 class="card-title text-lg">{tool.name}</h3>
									</div>
									<p class="text-base-content/70 text-sm mb-4">
										{tool.description}
									</p>
									<div class="card-actions justify-end">
										<a href="/{category.slug}/{tool.id}" class="btn btn-primary btn-sm">
											Use Tool
										</a>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<div class="text-center py-12">
						<div class="text-6xl mb-4">🛠️</div>
						<h3 class="text-xl font-semibold mb-2">No Tools Available</h3>
						<p class="text-base-content/70">
							Tools for this category are coming soon!
						</p>
					</div>
				{/if}
			</div>
		</div>
	</div>
{:else}
	<div class="container mx-auto px-4 sm:px-6 py-8">
		<div class="max-w-4xl mx-auto text-center">
			<div class="text-6xl mb-4">❌</div>
			<h1 class="text-4xl font-bold mb-4">Category Not Found</h1>
			<p class="text-xl text-base-content/70 mb-8">
				The category you're looking for doesn't exist.
			</p>
			<a href="/" class="btn btn-primary">
				Go Back Home
			</a>
		</div>
	</div>
{/if} 