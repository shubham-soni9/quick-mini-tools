import { Metadata } from 'next';
import ToolPage from '@/app/components/ToolPage';

interface PageProps {
  params: Promise<{
    tool: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool } = await params;
  return {
    title: `Finance Tool - Tiny Tools`,
    description: 'Comprehensive financial calculators and tools.',
  };
}

export async function generateStaticParams() {
  const commonFinanceTools = [
    'personal-loan-calculator-online',
    'auto-loan-calculator-online',
    'mortgage-calculator-online',
    'investment-calculator-online',
    'sip-calculator-systematic-investment-plan',
    'fd-calculator-fixed-deposit-online',
    'credit-card-payoff-calculator',
    'debt-to-income-ratio-calculator',
    'home-affordability-calculator',
    'rent-vs-buy-calculator-online'
  ];
  
  return commonFinanceTools.map((tool) => ({
    tool: tool.replace('finance-', ''),
  }));
}

export default async function FinanceToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="finance"
      toolSlug={tool}
      categoryTitle="Finance Tools"
      metadata={{
        title: 'Finance Tool - Tiny Tools',
        description: 'Comprehensive financial calculators and tools.',
      }}
      commonTools={[
        'personal-loan-calculator-online',
        'auto-loan-calculator-online',
        'mortgage-calculator-online',
        'investment-calculator-online',
        'sip-calculator-systematic-investment-plan',
        'fd-calculator-fixed-deposit-online',
        'credit-card-payoff-calculator',
        'debt-to-income-ratio-calculator',
        'home-affordability-calculator',
        'rent-vs-buy-calculator-online'
      ]}
    />
  );
} 