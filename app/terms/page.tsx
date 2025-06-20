export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
      
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Acceptance of Terms</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            By accessing and using Quick Mini Tools ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Description of Service</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
          Quick Mini Tools provides free online utilities and tools for developers and general users. Our services include but are not limited to Base64 encoding/decoding, JWT debugging, JSON to CSV conversion, and other utility tools.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Use License</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Permission is granted to temporarily use Quick Mini Tools for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose or for any public display</li>
            <li>Attempt to reverse engineer any software contained on Quick Mini Tools</li>
            <li>Remove any copyright or other proprietary notations from the materials</li>
            <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">User Responsibilities</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            You agree to use our tools responsibly and in accordance with applicable laws. You are responsible for:
          </p>
          <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
            <li>Ensuring the data you input is legal and appropriate</li>
            <li>Not using our tools for malicious purposes</li>
            <li>Not attempting to overload or disrupt our services</li>
            <li>Respecting the intellectual property rights of others</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Data and Privacy</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            All processing of your data occurs locally in your browser. We do not store, transmit, or permanently save any data you input into our tools. However, we may collect usage analytics to improve our services. Please review our Privacy Policy for more details.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Disclaimer</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            The materials on Quick Mini Tools are provided on an 'as is' basis. Quick Mini Tools makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Limitations</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            In no event shall Quick Mini Tools or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Quick Mini Tools, even if Quick Mini Tools or a Quick Mini Tools authorized representative has been notified orally or in writing of the possibility of such damage.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Accuracy of Materials</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            The materials appearing on Quick Mini Tools could include technical, typographical, or photographic errors. Quick Mini Tools does not warrant that any of the materials on its website are accurate, complete, or current. Quick Mini Tools may make changes to the materials contained on its website at any time without notice.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Links</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
          Quick Mini Tools has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Quick Mini Tools of the site. Use of any such linked website is at the user's own risk.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Modifications</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
          Quick Mini Tools may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms of Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            If you have any questions about these Terms of Service, please review our Privacy Policy or use our tools responsibly.
          </p>
        </section>
      </div>
    </div>
  );
} 