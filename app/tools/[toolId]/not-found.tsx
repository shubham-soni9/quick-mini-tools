export default function ToolNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">🔧</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Tool Not Found
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          The tool you're looking for doesn't exist or may have been moved.
        </p>
        <div className="space-y-3">
          <a 
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse All Tools
          </a>
          <br />
          <a 
            href="/"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 text-sm"
          >
            ← Back to Homepage
          </a>
        </div>
      </div>
    </div>
  );
} 