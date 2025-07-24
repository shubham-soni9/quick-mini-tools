<script lang="ts">
	import { getToolCountByCategory, getSubcategoriesForCategory, categories } from '$lib/constants';

	interface FeatureHighlight {
		text: string;
	}

	interface Stat {
		value: string;
		label: string;
	}

	interface CollectionCardProps {
		icon: string;
		title: string;
		description: string;
		features: FeatureHighlight[];
		stats: Stat[];
		linkHref: string;
		linkText: string;
		linkButtonClass: string;
		gradientFrom: string;
		gradientTo: string;
		borderColor: string;
		dotColor: string;
		statColor: string;
	}

	// Calculate actual tool counts and subcategory counts
	const getActualToolCount = (categorySlug: string): number => {
		return getToolCountByCategory(categorySlug);
	};

	const getActualSubcategoryCount = (categorySlug: string): number => {
		return getSubcategoriesForCategory(categorySlug).length;
	};

	const collections = [
		{
			icon: "💻",
			title: "Development Collection",
			description: "Essential tools for developers including code generators, formatters, encoders, and debugging utilities.",
			features: [
				{ text: "Code generators & formatters" },
				{ text: "Encryption & security tools" },
				{ text: "Data format converters" },
				{ text: "Web development utilities" }
			],
			stats: [
				{ value: `${getActualToolCount("development")}+`, label: "Development Tools" },
				{ value: `${getActualSubcategoryCount("development")}`, label: "Categories" },
				{ value: "Developer", label: "Focused" }
			],
			linkHref: "/development",
			linkText: "Browse Development Tools",
			linkButtonClass: "btn-primary",
			gradientFrom: "from-blue-50 to-indigo-50",
			gradientTo: "dark:from-blue-900/20 dark:to-indigo-900/20",
			borderColor: "border-blue-200 dark:border-blue-800",
			dotColor: "bg-blue-500",
			statColor: "text-blue-600 dark:text-blue-400"
		},
		{
			icon: "💰",
			title: "Finance Collection",
			description: "Comprehensive financial calculators for loans, investments, mortgages, and personal finance planning.",
			features: [
				{ text: "Loan & debt calculators" },
				{ text: "Investment & wealth tools" },
				{ text: "Mortgage & real estate" },
				{ text: "Tax & retirement planning" }
			],
			stats: [
				{ value: `${getActualToolCount("finance")}+`, label: "Finance Tools" },
				{ value: `${getActualSubcategoryCount("finance")}`, label: "Categories" },
				{ value: "Professional", label: "Grade" }
			],
			linkHref: "/finance",
			linkText: "Browse Finance Tools",
			linkButtonClass: "btn-success",
			gradientFrom: "from-green-50 to-emerald-50",
			gradientTo: "dark:from-green-900/20 dark:to-emerald-900/20",
			borderColor: "border-green-200 dark:border-green-800",
			dotColor: "bg-green-500",
			statColor: "text-green-600 dark:text-green-400"
		},
		{
			icon: "❤️",
			title: "Health Collection",
			description: "Health and fitness calculators for body measurements, nutrition, pregnancy, and medical monitoring.",
			features: [
				{ text: "Body & fitness calculators" },
				{ text: "Diet & nutrition tools" },
				{ text: "Pregnancy & women's health" },
				{ text: "Medical monitoring tools" }
			],
			stats: [
				{ value: `${getActualToolCount("health")}+`, label: "Health Tools" },
				{ value: `${getActualSubcategoryCount("health")}`, label: "Categories" },
				{ value: "Health", label: "Focused" }
			],
			linkHref: "/health",
			linkText: "Browse Health Tools",
			linkButtonClass: "btn-error",
			gradientFrom: "from-red-50 to-pink-50",
			gradientTo: "dark:from-red-900/20 dark:to-pink-900/20",
			borderColor: "border-red-200 dark:border-red-800",
			dotColor: "bg-red-500",
			statColor: "text-red-600 dark:text-red-400"
		},
		{
			icon: "🌐",
			title: "Network Collection",
			description: "Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools.",
			features: [
				{ text: "DNS & domain tools" },
				{ text: "Network diagnostics" },
				{ text: "Browser & HTTP analysis" },
				{ text: "Developer utilities" }
			],
			stats: [
				{ value: `${getActualToolCount("network")}+`, label: "Network Tools" },
				{ value: `${getActualSubcategoryCount("network")}`, label: "Categories" },
				{ value: "Real-time", label: "Analysis" }
			],
			linkHref: "/network",
			linkText: "Browse Network Tools",
			linkButtonClass: "btn-info",
			gradientFrom: "from-cyan-50 to-blue-50",
			gradientTo: "dark:from-cyan-900/20 dark:to-blue-900/20",
			borderColor: "border-cyan-200 dark:border-cyan-800",
			dotColor: "bg-cyan-500",
			statColor: "text-cyan-600 dark:text-cyan-400"
		},
		{
			icon: "⚡",
			title: "Physics Collection",
			description: "Advanced physics calculators covering mechanics, thermodynamics, electromagnetism, and modern physics.",
			features: [
				{ text: "Mechanics & dynamics" },
				{ text: "Thermodynamics & energy" },
				{ text: "Electromagnetism" },
				{ text: "Modern physics tools" }
			],
			stats: [
				{ value: `${getActualToolCount("physics")}+`, label: "Physics Tools" },
				{ value: `${getActualSubcategoryCount("physics")}`, label: "Categories" },
				{ value: "Scientific", label: "Accuracy" }
			],
			linkHref: "/physics",
			linkText: "Browse Physics Tools",
			linkButtonClass: "btn-secondary",
			gradientFrom: "from-indigo-50 to-purple-50",
			gradientTo: "dark:from-indigo-900/20 dark:to-purple-900/20",
			borderColor: "border-indigo-200 dark:border-indigo-800",
			dotColor: "bg-indigo-500",
			statColor: "text-indigo-600 dark:text-indigo-400"
		},
		{
			icon: "🏗️",
			title: "Construction Collection",
			description: "Construction and engineering calculators for building projects, materials, and structural analysis.",
			features: [
				{ text: "Building calculations" },
				{ text: "Material estimators" },
				{ text: "Structural analysis" },
				{ text: "Project planning tools" }
			],
			stats: [
				{ value: `${getActualToolCount("construction")}+`, label: "Construction Tools" },
				{ value: `${getActualSubcategoryCount("construction")}`, label: "Categories" },
				{ value: "Professional", label: "Grade" }
			],
			linkHref: "/construction",
			linkText: "Browse Construction Tools",
			linkButtonClass: "btn-warning",
			gradientFrom: "from-orange-50 to-yellow-50",
			gradientTo: "dark:from-orange-900/20 dark:to-yellow-900/20",
			borderColor: "border-orange-200 dark:border-orange-800",
			dotColor: "bg-orange-500",
			statColor: "text-orange-600 dark:text-orange-400"
		},
		{
			icon: "🌿",
			title: "Ecology Collection",
			description: "Environmental and ecological calculators for population dynamics, ecosystem analysis, and conservation.",
			features: [
				{ text: "Population ecology" },
				{ text: "Ecosystem analysis" },
				{ text: "Environmental impact" },
				{ text: "Conservation planning" }
			],
			stats: [
				{ value: `${getActualToolCount("ecology")}+`, label: "Ecology Tools" },
				{ value: `${getActualSubcategoryCount("ecology")}`, label: "Categories" },
				{ value: "Environmental", label: "Focused" }
			],
			linkHref: "/ecology",
			linkText: "Browse Ecology Tools",
			linkButtonClass: "btn-success",
			gradientFrom: "from-emerald-50 to-teal-50",
			gradientTo: "dark:from-emerald-900/20 dark:to-teal-900/20",
			borderColor: "border-emerald-200 dark:border-emerald-800",
			dotColor: "bg-emerald-500",
			statColor: "text-emerald-600 dark:text-emerald-400"
		},
		{
			icon: "🧪",
			title: "Chemistry Collection",
			description: "Comprehensive chemistry calculators for molecular calculations, reactions, and chemical analysis.",
			features: [
				{ text: "Molecular calculations" },
				{ text: "Chemical reactions" },
				{ text: "Stoichiometry tools" },
				{ text: "Physical chemistry" }
			],
			stats: [
				{ value: `${getActualToolCount("chemistry")}+`, label: "Chemistry Tools" },
				{ value: `${getActualSubcategoryCount("chemistry")}`, label: "Categories" },
				{ value: "Laboratory", label: "Grade" }
			],
			linkHref: "/chemistry",
			linkText: "Browse Chemistry Tools",
			linkButtonClass: "btn-accent",
			gradientFrom: "from-purple-50 to-violet-50",
			gradientTo: "dark:from-purple-900/20 dark:to-violet-900/20",
			borderColor: "border-purple-200 dark:border-purple-800",
			dotColor: "bg-purple-500",
			statColor: "text-purple-600 dark:text-purple-400"
		},
		{
			icon: "🧬",
			title: "Biology Collection",
			description: "Biological calculators for genetics, physiology, microbiology, and evolutionary biology.",
			features: [
				{ text: "Genetic calculations" },
				{ text: "Physiological processes" },
				{ text: "Microbiology tools" },
				{ text: "Evolutionary biology" }
			],
			stats: [
				{ value: `${getActualToolCount("biology")}+`, label: "Biology Tools" },
				{ value: `${getActualSubcategoryCount("biology")}`, label: "Categories" },
				{ value: "Research", label: "Grade" }
			],
			linkHref: "/biology",
			linkText: "Browse Biology Tools",
			linkButtonClass: "btn-success",
			gradientFrom: "from-green-50 to-lime-50",
			gradientTo: "dark:from-green-900/20 dark:to-lime-900/20",
			borderColor: "border-green-200 dark:border-green-800",
			dotColor: "bg-green-500",
			statColor: "text-green-600 dark:text-green-400"
		},
		{
			icon: "📝",
			title: "Text Tools Collection",
			description: "Text processing, formatting, encryption, and generation tools for content creators and developers.",
			features: [
				{ text: "Text processing tools" },
				{ text: "Formatting utilities" },
				{ text: "Encryption & security" },
				{ text: "Content generators" }
			],
			stats: [
				{ value: `${getActualToolCount("text-tools")}+`, label: "Text Tools" },
				{ value: `${getActualSubcategoryCount("text-tools")}`, label: "Categories" },
				{ value: "Content", label: "Focused" }
			],
			linkHref: "/text-tools",
			linkText: "Browse Text Tools",
			linkButtonClass: "btn-warning",
			gradientFrom: "from-orange-50 to-amber-50",
			gradientTo: "dark:from-orange-900/20 dark:to-amber-900/20",
			borderColor: "border-orange-200 dark:border-orange-800",
			dotColor: "bg-orange-500",
			statColor: "text-orange-600 dark:text-orange-400"
		}
	];
</script>

<section id="tools" class="scroll-mt-16 mt-8">
	<div class="container mx-auto px-4 sm:px-6">
		{#each collections as collection, index}
			<div class="mb-4 sm:mb-6">
				<div class="bg-gradient-to-r {collection.gradientFrom} {collection.gradientTo} rounded-lg sm:rounded-xl p-4 sm:p-6 border {collection.borderColor}">
					<div class="flex items-start space-x-2 sm:space-x-3">
						<div class="text-3xl sm:text-4xl">{collection.icon}</div>
						<div class="flex-1">
							<div class="flex items-start justify-between mb-2">
								<h3 class="text-lg sm:text-xl font-bold text-base-content">
									{collection.title}
								</h3>
								<a href={collection.linkHref} class="btn {collection.linkButtonClass} btn-xs sm:btn-sm">
									{collection.linkText}
								</a>
							</div>
							<p class="text-base-content/70 mb-2 sm:mb-3 text-sm sm:text-base">
								{collection.description}
							</p>
							
							<!-- Feature highlights - hidden on small devices -->
							<div class="hidden sm:grid grid-cols-1 lg:grid-cols-2 gap-3 mb-4">
								{#each collection.features as feature, featureIndex}
									<div class="flex items-center space-x-2">
										<div class="w-1.5 h-1.5 {collection.dotColor} rounded-full"></div>
										<span class="text-xs text-base-content/80">{feature.text}</span>
									</div>
								{/each}
							</div>
							
							<!-- Stats -->
							<div class="flex flex-wrap gap-2 sm:gap-4 text-xs">
								{#each collection.stats as stat, statIndex}
									<div class="flex items-center space-x-1">
										<span class="font-semibold {collection.statColor}">{stat.value}</span>
										<span class="text-base-content/70">{stat.label}</span>
									</div>
								{/each}
							</div>
						</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section> 