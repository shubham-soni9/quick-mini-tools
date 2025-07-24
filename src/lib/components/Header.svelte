<script lang="ts">
	import { page } from '$app/stores';
</script>

<header class="bg-base-100 shadow-sm border-b border-base-300">
	<div class="container mx-auto px-4 sm:px-6">
		<div class="flex items-center justify-between h-16">
			<!-- Logo -->
			<div class="flex items-center space-x-2">
				<a href="/" class="flex items-center space-x-2 text-xl font-bold text-primary">
					<span class="text-2xl">🛠️</span>
					<span>Quick Mini Tools</span>
				</a>
			</div>

			<!-- Navigation -->
			<nav class="hidden md:flex items-center space-x-6">
				<a href="/" class="text-base-content hover:text-primary transition-colors">
					Home
				</a>
				<a href="/development" class="text-base-content hover:text-primary transition-colors">
					Development
				</a>
				<a href="/finance" class="text-base-content hover:text-primary transition-colors">
					Finance
				</a>
				<a href="/health" class="text-base-content hover:text-primary transition-colors">
					Health
				</a>
				<a href="/network" class="text-base-content hover:text-primary transition-colors">
					Network
				</a>
			</nav>

			<!-- Mobile menu button -->
			<div class="md:hidden">
				<button class="btn btn-ghost btn-sm">
					<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
					</svg>
				</button>
			</div>
		</div>
	</div>
</header> 