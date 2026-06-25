import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

// Configure the worker for pdf.js
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function extractTextFromPDF(file: File): Promise<{ text: string }> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    // Load the PDF document
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let extractedText = '';
    
    // Iterate through all pages
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      // Combine the text items
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
        
      extractedText += pageText + '\n\n';
    }
    
    return { text: extractedText.trim() };
  } catch (error: unknown) {
    const err = error as Error & { name?: string };
    if (err.name === 'PasswordException') {
      throw new Error('This PDF is password protected. Please unlock it and try again.');
    }
    if (err.name === 'InvalidPDFException') {
      throw new Error('This file appears to be corrupted or is not a valid PDF.');
    }
    throw new Error('Failed to extract text from the PDF. Please try a different file.');
  }
}
