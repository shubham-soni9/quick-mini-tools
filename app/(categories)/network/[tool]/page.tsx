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
    title: `Network Tools - Quick Mini Tools`,
    description: 'Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools.',
  };
}



export default async function NetworkToolPage({ params }: PageProps) {
  const { tool } = await params;
  
  return (
    <ToolPage
      categorySlug="network"
      toolSlug={tool}
      categoryTitle="Network Tools"
      metadata={{
        title: 'Network Tools - Quick Mini Tools',
        description: 'Network utilities for DNS lookup, diagnostics, browser analysis, and developer tools.',
      }}
      commonTools={[
        'dns-lookup',
        'ip-lookup',
        'port-scanner',
        'ping-tool',
        'traceroute',
        'whois-lookup',
        'subnet-calculator'
      ]}
    />
  );
} 