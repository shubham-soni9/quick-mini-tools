<script lang="ts">
  import { onMount } from 'svelte';
  
  let count = 0;
  let name = '';
  
  function increment() {
    count += 1;
  }
  
  function decrement() {
    count -= 1;
  }
  
  onMount(() => {
    console.log('Svelte component mounted!');
  });
</script>

<div class="card bg-base-100 shadow-xl">
  <div class="card-body">
    <h2 class="card-title">Svelte Component Example</h2>
    <p>This is a Svelte component running in Astro!</p>
    
    <div class="flex items-center gap-4 my-4">
      <button class="btn btn-primary" on:click={decrement}>-</button>
      <span class="text-2xl font-bold">{count}</span>
      <button class="btn btn-primary" on:click={increment}>+</button>
    </div>
    
    <div class="form-control">
      <label class="label">
        <span class="label-text">Your Name</span>
      </label>
      <input 
        type="text" 
        placeholder="Enter your name" 
        class="input input-bordered"
        bind:value={name}
      />
    </div>
    
    {#if name}
      <div class="alert alert-success mt-4">
        <span>Hello, {name}! 👋</span>
      </div>
    {/if}
  </div>
</div> 