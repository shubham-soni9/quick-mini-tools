<script lang="ts">
	import { page } from '$app/stores';
	import { categories, getSubcategoriesForCategory, getToolsByCategoryAndSubcategory, getToolReadyStatus } from '$lib/constants';
	import { onMount } from 'svelte';

	let category: any = null;
	let subcategoriesWithReadyTools: any[] = [];
	let loading = true;
	let error = false;

	function getSubcategoryData(subcategorySlug: string) {
		return category?.subcategories?.find((s: any) => s.slug === subcategorySlug);
	}

	function getSubcategoryTools(subcategorySlug: string) {
		return getToolsByCategoryAndSubcategory(category.slug, subcategorySlug).filter(tool => getToolReadyStatus(tool));
	}

	onMount(() => {
		const categorySlug = $page.params.category;
		if (categorySlug) {
			category = categories.find(cat => cat.slug === categorySlug);
			
			if (category) {
				const subcategories = getSubcategoriesForCategory(categorySlug);
				
				// Filter subcategories to only include those with ready tools
				subcategoriesWithReadyTools = subcategories.filter(subcategory => {
					const subcategoryTools = getToolsByCategoryAndSubcategory(categorySlug, subcategory.slug);
					return subcategoryTools.some(tool => getToolReadyStatus(tool));
				});
			} else {
				error = true;
			}
		} else {
			error = true;
		}
		
		loading = false;
	});

	function toTitleCase(str: string): string {
		return str.replace(/\w\S*/g, (txt) => 
			txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
		);
	}
</script>

<svelte:head>
	<title>{category?.name || 'Category'} - Quick Mini Tools</title>
	<meta name="description" content={category?.description || 'Browse tools in this category'} />
</svelte:head>

{#if loading}
	<div class="container mx-auto px-4 py-8">
		<div class="flex justify-center items-center min-h-64">
			<span class="loading loading-spinner loading-lg"></span>
		</div>
	</div>
{:else if error || !category}
	<div class="container mx-auto px-4 py-8">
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
{:else if subcategoriesWithReadyTools.length === 0}
	<!-- Coming Soon Page -->
	<div class="container mx-auto px-4 py-8">
		<!-- Breadcrumb -->
		<div class="mb-6">
			<div class="breadcrumbs text-sm">
				<ul>
					<li>
						<a href="/" class="text-primary hover:text-primary-focus">
							Home
						</a>
					</li>
					<li>
						<span class="text-base-content">{category.name}</span>
					</li>
				</ul>
			</div>
		</div>

		<!-- Coming Soon Content -->
		<div class="text-center space-y-8 py-16">
			<div class="flex items-center justify-center space-x-4 mb-8">
				<div class="text-6xl">{category.icon}</div>
				<h1 class="text-4xl font-bold text-base-content">
					{category.name}
				</h1>
			</div>
			
			<div class="max-w-2xl mx-auto space-y-6">
				<div class="text-8xl mb-6">🚧</div>
				<h2 class="text-3xl font-bold text-base-content">
					Coming Soon!
				</h2>
				<p class="text-xl text-base-content/70">
					We're working hard to bring you amazing {category.name.toLowerCase()} tools. 
					Our team is currently developing and testing these utilities to ensure 
					they meet our high standards for accuracy and ease of use.
				</p>
				<div class="bg-base-200 rounded-lg p-6 mt-8">
					<h3 class="text-lg font-semibold text-base-content mb-3">
						What to expect:
					</h3>
					<ul class="text-left space-y-2 text-base-content/80">
						<li class="flex items-center space-x-2">
							<span class="text-primary">✓</span>
							<span>Professional-grade calculations and conversions</span>
						</li>
						<li class="flex items-center space-x-2">
							<span class="text-primary">✓</span>
							<span>User-friendly interface with instant results</span>
						</li>
						<li class="flex items-center space-x-2">
							<span class="text-primary">✓</span>
							<span>Comprehensive tool categories and subcategories</span>
						</li>
						<li class="flex items-center space-x-2">
							<span class="text-primary">✓</span>
							<span>Mobile-responsive design for all devices</span>
						</li>
					</ul>
				</div>
			</div>
		</div>

		<!-- Back to Home -->
		<div class="mt-12 text-center">
			<a href="/" class="btn btn-outline btn-lg">
				← Back to Home
			</a>
		</div>
	</div>
{:else}
	<!-- Category Page with Tools -->
	<div class="container mx-auto px-4 py-8">
		<!-- Breadcrumb -->
		<div class="mb-6">
			<div class="breadcrumbs text-sm">
				<ul>
					<li>
						<a href="/" class="text-primary hover:text-primary-focus">
							Home
						</a>
					</li>
					<li>
						<span class="text-base-content">{category.name}</span>
					</li>
				</ul>
			</div>
		</div>

		<!-- Category Header -->
		<div class="text-center space-y-6 mb-12">
			<div class="flex items-center justify-center space-x-4 mb-4">
				<div class="text-5xl">{category.icon}</div>
				<h1 class="text-4xl font-bold text-base-content">
					{category.name}
				</h1>
			</div>
			<p class="text-xl text-base-content/70 max-w-3xl mx-auto">
				{category.description}
			</p>
		</div>

		<!-- Subcategories Section -->
		<div class="mb-12">
			<h2 class="text-2xl font-bold text-base-content mb-8 text-center">Subcategories</h2>
			
			{#each subcategoriesWithReadyTools as subcategory}
				{@const subcategoryTools = getSubcategoryTools(subcategory.slug)}
				{@const subcategoryData = getSubcategoryData(subcategory.slug)}
				
				<div class="mb-8">
					<!-- Subcategory Header -->
					<div class="flex items-center space-x-3 mb-4">
						{#if subcategoryData?.icon}
							<span class="text-2xl">{subcategoryData.icon}</span>
						{/if}
						<h3 class="text-xl font-semibold text-base-content">
							{subcategoryData?.name || toTitleCase(subcategory.slug)}
						</h3>
						<span class="text-sm text-base-content/50 font-medium">
							({subcategoryTools.length} tools)
						</span>
					</div>
					
					<!-- Tools List for Mobile -->
					<div class="ml-8 space-y-2 lg:hidden">
						{#each subcategoryTools as tool, index}
							<div class="flex items-center space-x-3">
								<span class="text-base-content/60 font-medium min-w-[2rem]">
									{index + 1}.
								</span>
								<a 
									href="/{category.slug}/{tool.id}"
									class="flex items-center space-x-3 hover:text-primary transition-colors duration-200"
								>
									<span class="text-lg">{tool.icon}</span>
									<span class="font-medium text-base-content hover:text-primary">
										{tool.name}
									</span>
								</a>
							</div>
						{/each}
					</div>
					
					<!-- Tools Grid for Desktop/Laptop -->
					<div class="hidden lg:grid lg:grid-cols-2 2xl:grid-cols-3 lg:gap-4 lg:ml-8">
						{#each subcategoryTools as tool, index}
							<a 
								href="/{category.slug}/{tool.id}"
								class="flex items-center space-x-3 p-3 rounded-lg hover:bg-base-200 transition-all duration-200 hover:scale-105"
							>
								<span class="text-base-content/60 font-medium min-w-[2rem]">
									{index + 1}.
								</span>
								<span class="text-lg">{tool.icon}</span>
								<span class="font-medium text-base-content hover:text-primary">
									{tool.name}
								</span>
							</a>
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<!-- Back to Home -->
		<div class="mt-12 text-center">
			<a href="/" class="btn btn-outline btn-lg">
				← Back to Home
			</a>
		</div>
	</div>
{/if} 