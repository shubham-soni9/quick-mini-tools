import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getToolById, getAllToolIds, categories, Category } from '@/app/components/constants';
import ToolSkeleton from '@/app/components/ToolSkeleton';
import PersonalLoanCalculator from '../components/Personal Loan Calculator/PersonalLoanCalculator';
import { toolFaqData } from '@/app/components/utils/faqMapping';

interface Props {
  params: Promise<{
    toolId: string;
  }>;
}

// Generate static params for all tools (for SEO and performance)
export async function generateStaticParams() {
  const toolIds = getAllToolIds();
  return toolIds.map((toolId: string) => ({
    toolId: toolId,
  }));
}

// Generate metadata for each tool page (for SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  
  if (!tool) {
    return {
      title: 'Tool Not Found - Quick Mini Tools',
      description: 'The requested tool could not be found.',
    };
  }

  const category = categories.find((c: Category) => c.slug === tool.category);
  
  return {
    title: `${tool.name} - Free Online Tool | Quick Mini Tools`,
    description: `${tool.description} Use our free ${tool.name.toLowerCase()} tool online. Fast, secure, and easy to use.`,
    keywords: [
      tool.name.toLowerCase(),
      tool.category,
      category?.name.toLowerCase() || '',
      'online tool',
      'free tool',
      'converter',
      'generator',
      'calculator'
    ],
    openGraph: {
      title: `${tool.name} - Free Online Tool | Quick Mini Tools`,
      description: tool.description,
      url: `https://quickminitools.com/${tool.id}`,
      siteName: 'Quick Mini Tools',
      type: 'website',
    },
    alternates: {
      canonical: `/${tool.id}`,
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  
  if (!tool) {
    notFound();
  }

  const category = categories.find((c: Category) => c.slug === tool.category);

  // Render the appropriate tool component
  const renderToolComponent = () => {
    switch (tool.id) {
      case 'personal-loan-calculator-online':
        return <PersonalLoanCalculator />;
      default:
        // Default placeholder for tools that haven't been implemented yet
        return (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="text-center space-y-4">
              <div className="text-6xl">{tool.icon}</div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {tool.name} Tool
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {tool.description}
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  🚀 This is a placeholder for the {tool.name} functionality.
                  <br />
                  The actual tool implementation will be added here.
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <ToolSkeleton tool={tool} category={category} faqData={toolFaqData[tool.id]}>
      {renderToolComponent()}
    </ToolSkeleton>
  );
}