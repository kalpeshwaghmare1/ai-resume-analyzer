export default function PrivacyPage() {
  return (
    <main className="flex-grow w-full px-lg md:px-xl max-w-3xl mx-auto py-2xl">
      <div className="bg-surface border border-outline-variant/30 rounded-2xl p-xl md:p-3xl shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-lg tracking-tight">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none text-secondary">
          <p className="mb-md">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">1. Introduction</h2>
          <p className="mb-md">
            At AI Resume Analyzer, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our service.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">2. Information We Collect</h2>
          <p className="mb-md">
            <strong>Resume Data:</strong> When you upload a resume, we extract the text to perform ATS scoring and keyword analysis. We do not permanently store your resume files or the extracted text on our servers.
          </p>
          <p className="mb-md">
            <strong>Usage Data:</strong> We may collect standard usage data (such as IP addresses, browser types, and interaction metrics) to help us improve the performance and user experience of our application.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">3. Use of Artificial Intelligence</h2>
          <p className="mb-md">
            Our service utilizes third-party Large Language Models (such as Google Gemini) to provide personalized feedback and recommendations. The text extracted from your resume is securely transmitted to these APIs for analysis. These third-party services are bound by their own strict data privacy agreements and do not use your personal data to train their public models.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">4. Data Security</h2>
          <p className="mb-md">
            We implement industry-standard security measures to protect your personal information. Your resume data is processed in-memory and discarded after the analysis is complete. However, please be aware that no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">5. Contact Us</h2>
          <p className="mb-md">
            If you have questions or comments about this Privacy Policy, please reach out to us via our GitHub repository.
          </p>
        </div>
      </div>
    </main>
  );
}
