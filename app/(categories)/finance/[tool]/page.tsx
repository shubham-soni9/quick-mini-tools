import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getToolById, getAllToolIds, categories, Category } from '@/app/components/constants';
import ToolSkeleton from '@/app/components/ToolSkeleton';
import PersonalLoanCalculator from '../components/Personal Loan Calculator/PersonalLoanCalculator';
import PersonalLoanCalculatorAbout from '../components/Personal Loan Calculator/PersonalLoanCalculatorAbout';
import { toolFaqData } from '@/app/components/utils/faqMapping';

interface Props {
  params: Promise<{
    tool: string;
  }>;
}

// Generate static params for all tools (for SEO and performance)
export async function generateStaticParams() {
  const toolIds = getAllToolIds();
  return toolIds.map((tool: string) => ({
    tool: tool,
  }));
}

// Generate metadata for each tool page (for SEO)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool } = await params;
  const toolObj = getToolById(tool);
  
  if (!toolObj) {
    return {
      title: 'Tool Not Found - Quick Mini Tools',
      description: 'The requested tool could not be found.',
    };
  }

  const category = categories.find((c: Category) => c.slug === toolObj.category);
  
  return {
    title: `${toolObj.name}`,
    description: `${toolObj.description} Use our free ${toolObj.name.toLowerCase()} tool online. Fast, secure, and easy to use.`,
    keywords: [
      toolObj.name.toLowerCase(),
      toolObj.category,
      category?.name.toLowerCase() || '',
      'online tool',
      'free tool',
      'converter',
      'generator',
      'calculator'
    ],
    openGraph: {
      title: `${toolObj.name} - Free Online Tool | Quick Mini Tools`,
      description: toolObj.description,
      url: `https://quickminitools.com/finance/${toolObj.id}`,
      siteName: 'Quick Mini Tools',
      type: 'website',
    },
    alternates: {
      canonical: `/finance/${toolObj.id}`,
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const { tool } = await params;
  const toolObj = getToolById(tool);
  
  if (!toolObj) {
    notFound();
  }

  const category = categories.find((c: Category) => c.slug === toolObj.category);

  // Render the appropriate tool component
  const renderToolComponent = () => {
    switch (toolObj.id) {
      case 'personal-loan-calculator-online':
        return <PersonalLoanCalculator />;
      default:
        // Default placeholder for tools that haven't been implemented yet
        return (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="text-center space-y-4">
              <div className="text-6xl">{toolObj.icon}</div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {toolObj.name} Tool
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {toolObj.description}
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  🚀 This is a placeholder for the {toolObj.name} functionality.
                  <br />
                  The actual tool implementation will be added here.
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  // Get about content for specific tools
  const getAboutContent = () => {
    switch (toolObj.id) {
      case 'personal-loan-calculator-online':
        return <PersonalLoanCalculatorAbout />;
      default:
        return null;
    }
  };

  return (
    <ToolSkeleton 
      tool={toolObj} 
      category={category} 
      faqData={toolFaqData[toolObj.id]}
      aboutContent={getAboutContent()}
    >
      {renderToolComponent()}
    </ToolSkeleton>
  );
}