import React, { useState, useRef } from 'react';
import { extractTextFromPDF } from '../../utils/pdfParser';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface UploadZoneProps {
  onExtractionSuccess: (text: string, jobDescription?: string) => void;
}

export default function UploadZone({ onExtractionSuccess }: UploadZoneProps) {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const validateFile = (file: File): string | null => {
    if (file.type !== 'application/pdf') {
      return 'Invalid file type. Please upload a PDF.';
    }
    if (file.size === 0) {
      return 'The file appears to be empty.';
    }
    if (file.size > 5 * 1024 * 1024) {
      return 'File is too large. Maximum size is 5MB.';
    }
    return null;
  };

  const processFile = async (file: File) => {
    setError(null);
    const validationError = validateFile(file);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    setLoadingStep('Uploading Resume...');

    try {
      // Step 1: Simulated Upload Delay
      await new Promise(resolve => setTimeout(resolve, 400));
      
      // Step 2: Extracting Text
      setLoadingStep('Extracting Resume Content...');
      const { text } = await extractTextFromPDF(file);
      await new Promise(resolve => setTimeout(resolve, 600));

      // Step 3: Preparing ATS
      setLoadingStep('Calculating ATS Score...');
      await new Promise(resolve => setTimeout(resolve, 500));

      onExtractionSuccess(text, jobDescription.trim() || undefined);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during extraction.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <section ref={ref} className={`w-full max-w-3xl mx-auto mt-xl transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="bg-surface border border-outline-variant/30 rounded-xl p-lg md:p-xl flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow duration-300">
        <h1 className="text-3xl font-bold tracking-tight mb-xs text-on-surface">Upload Resume</h1>
        <p className="text-body-md text-secondary mb-xl">Analyze your resume against industry standards in seconds.</p>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept=".pdf" 
          className="hidden" 
        />
        
        <div 
          role="button"
          tabIndex={0}
          aria-label="Upload Resume PDF"
          onClick={isLoading ? undefined : handleClick}
          onKeyDown={isLoading ? undefined : handleKeyDown}
          onDragOver={isLoading ? undefined : handleDragOver}
          onDragLeave={isLoading ? undefined : handleDragLeave}
          onDrop={isLoading ? undefined : handleDrop}
          className={`w-full border-2 border-dashed transition-all duration-300 rounded-lg p-xl md:p-3xl flex flex-col items-center justify-center group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
            isLoading ? 'bg-surface-container-low border-outline-variant cursor-wait' :
            isDragging ? 'bg-primary/5 border-primary cursor-copy' : 
            'border-outline-variant bg-surface hover:bg-surface-container-low hover:border-primary cursor-pointer'
          }`}
        >
          {!isLoading && <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>}
          
          {isLoading ? (
            <div className="flex flex-col items-center gap-md">
              <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
              <span className="font-label-md text-label-md text-primary animate-pulse">{loadingStep}</span>
            </div>
          ) : (
            <>
              <span className={`material-symbols-outlined text-[48px] mb-md transition-colors duration-300 transform group-hover:-translate-y-1 ${isDragging ? 'text-primary' : 'text-secondary group-hover:text-primary'}`} style={{ fontVariationSettings: "'FILL' 0" }}>upload_file</span>
              <span className={`font-label-md text-label-md mb-xs transition-colors duration-300 ${isDragging ? 'text-primary' : 'text-on-surface group-hover:text-primary'}`}>
                {isDragging ? 'Drop PDF Here' : 'Drag & Drop PDF Here or Click to Upload'}
              </span>
              <span className="font-label-sm text-label-sm text-secondary">Supported: PDF Only Maximum 5MB</span>
            </>
          )}
        </div>

        <div className="w-full mt-xl text-left">
          <label htmlFor="job-description" className="block text-label-md font-semibold text-on-surface mb-sm flex items-center gap-xs">
            <span className="material-symbols-outlined text-[18px] text-primary">work</span>
            Target Job Description <span className="text-secondary font-normal ml-xs text-label-sm">(Optional)</span>
          </label>
          <textarea
            id="job-description"
            className="w-full bg-surface border border-outline-variant rounded-lg p-md text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline resize-y"
            placeholder="Paste the job description here to tailor the AI analysis and recommendations to the specific role..."
            rows={4}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {error && (
          <div className="mt-md flex items-center gap-sm text-error bg-error-container/30 px-md py-sm rounded-lg border border-error/20">
            <span className="material-symbols-outlined text-[20px]">error</span>
            <span className="font-body-sm">{error}</span>
          </div>
        )}
      </div>
    </section>
  );
}
