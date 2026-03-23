'use client';

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

// Initialize PDF.js worker
if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
}

export default function PdfViewer({ 
  fileUrl, 
  onLoadSuccess,
  scale = 1.0 
}: { 
  fileUrl: string;
  onLoadSuccess: (numPages: number) => void;
  scale?: number;
}) {
  const [pages, setPages] = useState<number>();
  
  // Calculate a responsive base width considering standard mobile margins
  const baseWidth = typeof window !== 'undefined' 
    ? Math.min(window.innerWidth - 32, 800)
    : 800;

  return (
    <Document
      file={fileUrl}
      onLoadSuccess={({ numPages }) => {
        setPages(numPages);
        onLoadSuccess(numPages);
      }}
      onLoadError={(e) => {
        console.error('Error loading PDF:', e);
        onLoadSuccess(0); // Trigger loading false even on error
      }}
      className="flex flex-col items-center max-w-full"
      loading={null}
    >
      {Array.from(new Array(pages || 0), (el, index) => (
        <div 
          key={`page_${index + 1}`} 
          className="mb-4 shadow-xl shrink-0 overflow-hidden bg-white"
          style={{ 
             borderRadius: `${8 * scale}px`,
             transition: 'transform 0.2s ease-out'
          }}
        >
          <Page 
            pageNumber={index + 1} 
            width={baseWidth}
            scale={scale}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </div>
      ))}
    </Document>
  );
}
