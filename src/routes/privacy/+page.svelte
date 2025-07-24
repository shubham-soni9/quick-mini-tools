<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>Privacy Policy - Quick Mini Tools</title>
	<meta name="description" content="Privacy Policy for Quick Mini Tools" />
</svelte:head>

<div class="container mx-auto px-4 sm:px-6 py-8">
	<div class="max-w-4xl mx-auto">
		<h1 class="text-3xl font-bold mb-8">Privacy Policy</h1>
		
		<div class="prose prose-lg max-w-none">
			<p class="text-base-content/70 mb-6">
				Last updated: {new Date().toLocaleDateString()}
			</p>
			
			<section class="mb-8">
				<h2 class="text-2xl font-semibold mb-4">Information We Collect</h2>
				<p class="mb-4">
					Quick Mini Tools is committed to protecting your privacy. We collect minimal information necessary to provide our services.
				</p>
				<ul class="list-disc list-inside space-y-2">
					<li>Usage analytics to improve our tools</li>
					<li>Technical information about your browser and device</li>
					<li>Information you voluntarily provide when using our tools</li>
				</ul>
			</section>
			
			<section class="mb-8">
				<h2 class="text-2xl font-semibold mb-4">How We Use Your Information</h2>
				<p class="mb-4">
					We use the collected information to:
				</p>
				<ul class="list-disc list-inside space-y-2">
					<li>Provide and improve our online tools and services</li>
					<li>Analyze usage patterns to enhance user experience</li>
					<li>Ensure the security and functionality of our platform</li>
				</ul>
			</section>
			
			<section class="mb-8">
				<h2 class="text-2xl font-semibold mb-4">Data Security</h2>
				<p>
					We implement appropriate security measures to protect your information. However, no method of transmission over the internet is 100% secure.
				</p>
			</section>
			
			<section class="mb-8">
				<h2 class="text-2xl font-semibold mb-4">Contact Us</h2>
				<p>
					If you have any questions about this Privacy Policy, please contact us.
				</p>
			</section>
		</div>
	</div>
</div> 