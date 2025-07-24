<script lang="ts">
  interface FAQItem {
    question: string;
    answer: string;
  }

  interface Props {
    faqs: FAQItem[];
    title?: string;
    accordionName?: string;
  }

  export let faqs: FAQItem[];
  export let title: string = "Frequently Asked Questions";
  export let accordionName: string = "faq-accordion";
</script>

<div class="card bg-base-100 shadow-xs">
  <div class="card-body">
    <h3 class="card-title text-base">{title}</h3>
    <div class="space-y-4">
      {#each faqs as faq, index}
        <div class="collapse collapse-arrow bg-base-200">
          <input type="checkbox" name="{accordionName}-{index}" />
          <div class="collapse-title text-sm font-medium">
            {faq.question}
          </div>
          <div class="collapse-content">
            <p class="text-sm text-base-content/80 leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div> 