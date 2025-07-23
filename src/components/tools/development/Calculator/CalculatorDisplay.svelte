<script lang="ts">
  export let value: string = '0';
  export let operation: string | null = null;
  export let previousValue: number | null = null;

  $: displayText = value;
  $: historyText = previousValue !== null && operation 
    ? `${previousValue} ${operation}` 
    : '';
</script>

<div class="calculator-display">
  <!-- History Display -->
  {#if historyText}
    <div class="text-right text-sm text-gray-500 mb-1 font-mono">
      {historyText}
    </div>
  {/if}
  
  <!-- Main Display -->
  <div class="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-right">
    <div class="text-3xl font-mono font-bold text-gray-900 dark:text-white">
      {displayText}
    </div>
  </div>
  
  <!-- Framework Indicator -->
  <div class="text-xs text-center mt-2 text-gray-400">
    Svelte Display Component
  </div>
</div>

<style>
  .calculator-display {
    width: 100%;
  }
  
  .calculator-display :global(.font-mono) {
    font-family: 'Courier New', monospace;
  }
</style> 