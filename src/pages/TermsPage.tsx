export default function TermsPage() {
  return (
    <main className="flex-grow w-full px-lg md:px-xl max-w-3xl mx-auto py-2xl">
      <div className="bg-surface border border-outline-variant/30 rounded-2xl p-xl md:p-3xl shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-lg tracking-tight">Terms of Service</h1>
        
        <div className="prose prose-slate max-w-none text-secondary">
          <p className="mb-md">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">1. Acceptance of Terms</h2>
          <p className="mb-md">
            By accessing and using the AI Resume Analyzer website and services, you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">2. Description of Service</h2>
          <p className="mb-md">
            AI Resume Analyzer provides automated resume scoring, keyword extraction, and AI-generated feedback. The Service is provided "as is" and is intended for informational and educational purposes only.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">3. No Guarantee of Employment</h2>
          <p className="mb-md">
            While our tools are designed to help you optimize your resume for Applicant Tracking Systems (ATS), we do not guarantee that using our service will result in job interviews, offers, or employment. The hiring process is subjective and depends on numerous factors beyond the scope of this tool.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">4. User Responsibilities</h2>
          <p className="mb-md">
            You agree not to upload any resumes containing sensitive personal information (such as Social Security numbers, banking details, or highly confidential data) that is not strictly necessary for a standard job application.
          </p>

          <h2 className="text-xl font-semibold text-on-surface mt-xl mb-sm">5. Limitation of Liability</h2>
          <p className="mb-md">
            In no event shall AI Resume Analyzer or its developers be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
          </p>
        </div>
      </div>
    </main>
  );
}
