<script>
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import GoogleAnalytics from '$lib/components/GoogleAnalytics.svelte';
</script>

<svelte:head>
	<title>Quick Mini Tools - Free Online Tools, Converters, Calculators & More</title>
	<meta name="description" content="A growing collection of free, fast, and easy-to-use online tools, converters, calculators, and generators. Organized by category for productivity, AI, finance, and more." />
	<meta name="keywords" content="tools, online tools, converters, calculators, generators, AI tools, free tools, productivity, finance, json to csv, image generator, random data generator" />
	<meta property="og:title" content="Quick Mini Tools - Free Online Tools, Converters, Calculators & More" />
	<meta property="og:description" content="A growing collection of free, fast, and easy-to-use online tools, converters, calculators, and generators. Organized by category for productivity, AI, finance, and more." />
	<meta property="og:url" content="https://quickminitools.com" />
	<meta property="og:site_name" content="Quick Mini Tools" />
	<meta property="og:image" content="/home.svg" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content="website" />
</svelte:head>

<GoogleAnalytics />
<div class="flex flex-col min-h-screen">
	<Header />
	<main class="flex-1 flex flex-col">
		<slot />
	</main>
	<Footer />
</div> 