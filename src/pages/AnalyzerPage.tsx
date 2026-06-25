import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import UploadZone from '../components/analyzer/UploadZone';
import Button from '../components/ui/Button';
import ATSScore from '../components/analyzer/ATSScore';
import ScoreBreakdown from '../components/analyzer/ScoreBreakdown';
import ExecutiveSummary from '../components/analyzer/ExecutiveSummary';
import StatsGrid from '../components/analyzer/StatsGrid';
import { useScrollReveal } from '../hooks/useScrollReveal';

import SkillsSection from '../components/analyzer/SkillsSection';
import Recommendations from '../components/analyzer/Recommendations';
import { analyzeResume } from '../services/atsEngine';
import type { ATSResult } from '../services/atsEngine';
import { api } from '../services/api';
import type { AIAnalysis } from '../services/api';

// Force Vite HMR reload to resolve the ReferenceError
export default function AnalyzerPage() {
  const [extractedText, setExtractedText] = useState<string | null>(null);
  const [aiResults, setAiResults] = useState<AIAnalysis | null>(null);
  const [isAILoading, setIsAILoading] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const isSample = searchParams.get('sample') === 'true';
  
  const atsResults = useMemo<ATSResult | null>(() => {
    if (!extractedText) return null;
    return analyzeResume(extractedText);
  }, [extractedText]);

  const handleExtractionSuccess = async (text: string, jobDescription?: string) => {
    setExtractedText(text);
    const localAtsResults = analyzeResume(text);
    
    // Call AI Integration
    try {
      setIsAILoading(true);
      
      const startTime = Date.now();
      const aiResponse = await api.analyzeWithAI(text, localAtsResults, jobDescription);
      
      // Ensure skeletons show for at least 1.5s to prevent abrupt flashing
      const elapsed = Date.now() - startTime;
      if (elapsed < 1500) {
        await new Promise(resolve => setTimeout(resolve, 1500 - elapsed));
      }
      
      setAiResults(aiResponse);
    } catch (err: unknown) {
      // Fallback AI results to prevent infinite loading state and raw errors
      setAiResults({
        executiveSummary: 'AI analysis is temporarily unavailable. Please rely on the standard ATS scoring and statistics provided.',
        strengths: [],
        areasForImprovement: [],
        recommendations: [],
        quickInsights: []
      });
    } finally {
      setIsAILoading(false);
    }
  };

  const handleReset = () => {
    setExtractedText(null);
    setAiResults(null);
    if (isSample) {
      setSearchParams({});
    }
  };

  useEffect(() => {
    if (isSample) {
      const mockResumeText = `
JOHN DOE
Senior Software Engineer
New York, NY | johndoe@example.com | (555) 123-4567

SUMMARY
Experienced Software Engineer with 5+ years of experience in full-stack development, specializing in React, Node.js, and TypeScript. Proven ability to build scalable web applications and improve system performance.

EXPERIENCE
Senior Software Engineer - TechCorp
Jan 2020 - Present
- Led the migration of a legacy monolithic application to a microservices architecture using Node.js, improving system reliability by 40%.
- Developed dynamic front-end components using React and Redux, increasing user engagement by 25%.
- Implemented CI/CD pipelines using GitHub Actions.

Software Developer - WebSolutions
Jun 2017 - Dec 2019
- Built responsive user interfaces using HTML, CSS, and JavaScript.
- Optimized database queries in PostgreSQL, reducing load times.
- Collaborated with UX designers to implement accessible design patterns.

EDUCATION
Bachelor of Science in Computer Science
University of Technology - May 2017

SKILLS
JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, Git, CI/CD, Agile Methodologies, RESTful APIs.
      `;
      
      // Set extracted text so atsResults compute locally via atsEngine
      setExtractedText(mockResumeText);
      
      // Provide hardcoded AI results to avoid burning API tokens for the demo
      setAiResults({
        executiveSummary: "This is a strong, experienced software engineering resume. The formatting is clean and parsable. However, it lacks specific metrics in the older experience roles and is missing some modern cloud infrastructure keywords.",
        strengths: [
          { title: "Leadership", description: "Strong leadership experience mentioned" },
          { title: "Formatting", description: "Clear, standard section headings" },
          { title: "Tech Stack", description: "Good mix of frontend and backend technologies" }
        ],
        areasForImprovement: [
          { title: "Metrics", description: "Older experience lacks quantified metrics" },
          { title: "Keywords", description: "Missing modern DevOps keywords like Docker or AWS" },
          { title: "Summary", description: "Summary could be more tailored to specific achievements" }
        ],
        recommendations: [
          {
            priority: "High",
            message: "Add specific metrics to your WebSolutions role (e.g., instead of 'reducing load times', use 'reducing load times by 30%')."
          },
          {
            priority: "Medium",
            message: "If you have experience with AWS, GCP, Azure, or Docker, make sure to explicitly list them in your Skills section."
          }
        ],
        quickInsights: [
          { type: "positive", text: "Formatting is highly ATS-friendly" },
          { type: "negative", text: "Keyword match could be improved" },
          { type: "positive", text: "Strong use of action verbs" }
        ]
      });
    }
  }, [isSample]);

  const handleCopyResults = () => {
    if (!atsResults) return;

    const allSkills = Object.values(atsResults.skills).flat();

    const text = `
=== Resume Analysis Results ===

Overall ATS Score: ${atsResults.atsScore}/100 (${atsResults.resumeHealth})

-- Breakdown --
Keywords: ${atsResults.breakdown.keywords}/15
Structure & Format: ${atsResults.breakdown.experience + atsResults.breakdown.education + atsResults.breakdown.contactInfo}/45
Readability: ${atsResults.breakdown.formatting}/40

-- Top Skills Detected --
${allSkills.length > 0 ? allSkills.join(', ') : 'None detected'}

-- Missing Keywords --
${atsResults.missingKeywords.length > 0 ? atsResults.missingKeywords.join(', ') : 'None detected'}

-- Executive Summary --
${aiResults?.executiveSummary || 'Loading AI summary...'}

-- Key Recommendations --
${aiResults?.recommendations.map((r, i) => `${i + 1}. [${r.priority.toUpperCase()}] ${r.message}`).join('\n') || 'Loading AI recommendations...'}
    `.trim();

    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const handleExportPDF = () => {
    window.print();
  };

  const { ref: resultsRef, isVisible: resultsVisible } = useScrollReveal(0.1);

  return (
    <main className="flex-grow w-full px-lg md:px-xl max-w-max-width mx-auto py-xl flex flex-col gap-3xl">
      {!extractedText && (
        <UploadZone onExtractionSuccess={handleExtractionSuccess} />
      )}
      
      {extractedText && atsResults && (
        <section ref={resultsRef} className={`w-full transition-all duration-1000 ${resultsVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          {isSample && (
            <div className="mb-lg flex items-start gap-sm bg-primary/10 border border-primary/20 text-primary p-md rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-[20px] mt-0.5">info</span>
              <div>
                <p className="font-semibold text-sm">Interactive Sample Analysis</p>
                <p className="text-sm mt-0.5 opacity-90">This is a realistic preview of the dashboard. Export and copy features are disabled for samples. Upload your own resume to get your personalized report!</p>
              </div>
            </div>
          )}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-md mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Analysis Results</h2>
            <div className="flex flex-wrap gap-sm md:gap-md items-center print:hidden">
              {isAILoading && (
                <div className="flex items-center gap-xs text-primary bg-primary bg-opacity-10 px-md py-xs rounded-full">
                  <span className="material-symbols-outlined text-[16px] animate-spin">sync</span>
                  <span className="text-label-sm font-label-sm font-medium">Analyzing with AI...</span>
                </div>
              )}
              {!isSample && (
                <>
                  <Button variant="outline" size="sm" className="gap-xs" onClick={handleExportPDF}>
                    <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
                    Export PDF
                  </Button>
                  <Button variant="outline" size="sm" className="gap-xs" onClick={handleCopyResults}>
                    <span className="material-symbols-outlined text-[18px]">
                      {isCopied ? 'check' : 'content_copy'}
                    </span>
                    {isCopied ? 'Copied!' : 'Copy Results'}
                  </Button>
                </>
              )}
              <Button variant="primary" size="sm" onClick={handleReset}>
                {isSample ? 'Upload Your Resume' : 'Analyze Another'}
              </Button>
            </div>
          </div>
          
          
          <div className="bento-grid relative">
            <ATSScore 
              score={atsResults.atsScore} 
              health={atsResults.resumeHealth}
              keywordsScore={atsResults.breakdown.keywords}
              structureScore={atsResults.breakdown.experience + atsResults.breakdown.education + atsResults.breakdown.contactInfo}
              readabilityScore={atsResults.breakdown.formatting}
              quickInsights={aiResults?.quickInsights}
            />
            <ScoreBreakdown breakdown={atsResults.breakdown} />

            <ExecutiveSummary summary={aiResults?.executiveSummary || ''} isAILoading={isAILoading} />
            
            <SkillsSection 
              skills={atsResults.skills} 
              missingKeywords={atsResults.missingKeywords} 
              strengths={aiResults?.strengths}
              areasForImprovement={aiResults?.areasForImprovement}
              isAILoading={isAILoading}
            />
            
            <StatsGrid statistics={atsResults.statistics} />
            
            <Recommendations recommendations={aiResults?.recommendations || []} isAILoading={isAILoading} />
          </div>
        </section>
      )}
    </main>
  );
}
