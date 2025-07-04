import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getToolById, categories, Category } from '@/app/components/constants';
import ToolSkeleton from '@/app/components/ToolSkeleton';
import PersonalLoanCalculator from '../components/Personal Loan Calculator/PersonalLoanCalculator';
import PersonalLoanCalculatorAbout from '../components/Personal Loan Calculator/PersonalLoanCalculatorAbout';
import { toolFaqData } from '@/app/components/utils/faqMapping';
import { generateToolMetadata } from '@/app/components/utils/metadataUtils';

interface Props {
  params: Promise<{
    tool: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool } = await params;
  return generateToolMetadata({
    categorySlug: 'finance',
    toolSlug: tool
  });
}

export default async function FinanceToolPage({ params }: Props) {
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
                {toolObj.name}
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