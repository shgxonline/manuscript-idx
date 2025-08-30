
"use client";

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useDropzone } from 'react-dropzone';
import { FileUp, X, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';
import { addProject } from '@/lib/api';

const MAX_SIZE = 50 * 1024 * 1024; // 50MB
const ACCEPTED_FORMATS = {
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/plain': ['.txt'],
  'application/pdf': ['.pdf'],
};

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: (file: File) => addProject(file),
    onSuccess: (data) => {
      toast({
        title: 'Project Created',
        description: `${file?.name} has been uploaded.`,
      });
      router.push(`/project/${data.id}/format`);
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: error.message,
      });
    }
  });

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
    setError(null);
    setFile(null);

    if (fileRejections.length > 0) {
      const firstError = fileRejections[0].errors[0];
      if (firstError.code === 'file-too-large') {
        setError('File is larger than 50MB.');
      } else if (firstError.code === 'file-invalid-type') {
        setError('Invalid file type. Please upload a .docx, .txt, or .pdf file.');
      } else {
        setError(firstError.message);
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_FORMATS,
    maxSize: MAX_SIZE,
    multiple: false,
  });

  const handleContinue = () => {
    if (file) {
      mutation.mutate(file);
    }
  };

  return (
    <div className="container mx-auto">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold font-headline mb-2">Upload Your Manuscript</h1>
        <p className="text-muted-foreground mb-8">Let&apos;s start by getting your work into the system.</p>
        
        <div className="w-full max-w-2xl">
          <div
            {...getRootProps()}
            className={cn(
              "flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors",
              isDragActive ? "border-primary bg-primary/10" : "border-border hover:border-primary/50",
              error && "border-destructive bg-destructive/10"
            )}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <FileUp className={cn("w-10 h-10 mb-3", isDragActive ? "text-primary" : "text-muted-foreground")} />
              {isDragActive ? (
                <p className="font-semibold text-primary">Drop the file here ...</p>
              ) : (
                <>
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">DOCX, TXT, or PDF (MAX. 50MB)</p>
                </>
              )}
            </div>
          </div>
          
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}

          {file && !error && (
            <div className="mt-4 flex items-center justify-between p-3 bg-card border rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm font-medium truncate">{file.name}</span>
              </div>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setFile(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <Button
              size="lg"
              onClick={handleContinue}
              disabled={!file || !!error || mutation.isPending}
              style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
            >
              {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
