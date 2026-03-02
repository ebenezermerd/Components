"use client";

import { ComponentPreview } from "@/components/component-preview";
import { Upload, FileImage, X, CheckCircle2, File, CloudUpload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useCallback } from "react";

function DragDropUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string }[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setIsDragging(true);
    else if (e.type === "dragleave") setIsDragging(false);
  }, []);

  const addFile = () => {
    setFiles((prev) => [
      ...prev,
      { name: `document-${prev.length + 1}.pdf`, size: `${(Math.random() * 5 + 0.5).toFixed(1)} MB` },
    ]);
    setIsDragging(false);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={(e) => { e.preventDefault(); addFile(); }}
        onClick={addFile}
        className={cn(
          "relative cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200",
          isDragging
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <div className={cn(
            "rounded-full p-3 transition-colors",
            isDragging ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
          )}>
            <CloudUpload className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-medium">
              {isDragging ? "Drop your files here" : "Drag & drop files here"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              or <span className="text-primary font-medium">click to browse</span>
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            PDF, PNG, JPG up to 10MB
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-lg border bg-card p-3 transition-all animate-in slide-in-from-top-2"
            >
              <div className="rounded-lg bg-primary/10 p-2">
                <File className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{file.size}</p>
              </div>
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <button
                onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ImageUpload() {
  const [preview, setPreview] = useState(false);

  return (
    <div className="w-full max-w-sm">
      {!preview ? (
        <div
          onClick={() => setPreview(true)}
          className="group cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-muted-foreground/25 transition-all hover:border-primary/50"
        >
          <div className="flex flex-col items-center gap-3 p-12">
            <div className="rounded-full bg-muted p-4 transition-colors group-hover:bg-primary/10">
              <FileImage className="h-8 w-8 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Upload Image</p>
              <p className="mt-1 text-xs text-muted-foreground">
                SVG, PNG, JPG or GIF (max. 800x400px)
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-xl border">
          <div className="aspect-video bg-gradient-to-br from-primary/20 via-primary/10 to-secondary flex items-center justify-center">
            <FileImage className="h-16 w-16 text-primary/40" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPreview(false)}
            >
              Change Image
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function CompactUpload() {
  const [fileName, setFileName] = useState("");

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center gap-3 rounded-lg border bg-card p-2">
        <Button
          variant="secondary"
          size="sm"
          className="shrink-0"
          onClick={() => setFileName(fileName ? "" : "presentation.pdf")}
        >
          <Upload className="mr-2 h-4 w-4" />
          Choose File
        </Button>
        <span className="truncate text-sm text-muted-foreground">
          {fileName || "No file chosen"}
        </span>
        {fileName && (
          <button
            onClick={() => setFileName("")}
            className="ml-auto shrink-0 rounded-md p-1 text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

const dragDropCode = `import { useState, useCallback } from "react";
import { CloudUpload, File, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function DragDropUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string }[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setIsDragging(true);
    else if (e.type === "dragleave") setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [
      ...prev,
      ...droppedFiles.map((f) => ({
        name: f.name,
        size: \`\${(f.size / 1024 / 1024).toFixed(1)} MB\`,
      })),
    ]);
  }, []);

  return (
    <div className="w-full max-w-md space-y-4">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "relative cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all",
          isDragging
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-muted-foreground/25 hover:border-primary/50"
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="rounded-full bg-muted p-3">
            <CloudUpload className="h-8 w-8" />
          </div>
          <p className="text-sm font-medium">Drag & drop files here</p>
          <p className="text-xs text-muted-foreground">
            or <span className="text-primary font-medium">click to browse</span>
          </p>
          <p className="text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB</p>
        </div>
      </div>
      {files.map((file, i) => (
        <div key={i} className="flex items-center gap-3 rounded-lg border p-3">
          <File className="h-4 w-4 text-primary" />
          <span className="flex-1 text-sm truncate">{file.name}</span>
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <button onClick={() => setFiles((p) => p.filter((_, j) => j !== i))}>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}`;

const imageUploadCode = `import { useState } from "react";
import { FileImage } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ImageUpload() {
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="w-full max-w-sm">
      {!preview ? (
        <label className="group cursor-pointer block rounded-xl border-2 border-dashed border-muted-foreground/25 transition-all hover:border-primary/50">
          <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
          <div className="flex flex-col items-center gap-3 p-12">
            <div className="rounded-full bg-muted p-4 group-hover:bg-primary/10">
              <FileImage className="h-8 w-8 text-muted-foreground group-hover:text-primary" />
            </div>
            <p className="text-sm font-medium">Upload Image</p>
            <p className="text-xs text-muted-foreground">
              SVG, PNG, JPG or GIF (max. 800x400px)
            </p>
          </div>
        </label>
      ) : (
        <div className="relative overflow-hidden rounded-xl border">
          <img src={preview} alt="Preview" className="aspect-video w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100">
            <Button variant="secondary" size="sm" onClick={() => setPreview(null)}>
              Change Image
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}`;

const compactUploadCode = `import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CompactUpload() {
  const [fileName, setFileName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="w-full max-w-md">
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
      />
      <div className="flex items-center gap-3 rounded-lg border bg-card p-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="mr-2 h-4 w-4" />
          Choose File
        </Button>
        <span className="truncate text-sm text-muted-foreground">
          {fileName || "No file chosen"}
        </span>
        {fileName && (
          <button onClick={() => setFileName("")} className="ml-auto p-1 hover:bg-muted rounded-md">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}`;

export default function UploadPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Upload</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          File upload components with drag & drop, image preview, and compact variants.
        </p>
      </div>

      <div className="space-y-8">
        <ComponentPreview
          title="Drag & Drop Upload"
          description="A full-featured drag and drop upload zone with file list and progress indicators."
          code={dragDropCode}
        >
          <DragDropUpload />
        </ComponentPreview>

        <ComponentPreview
          title="Image Upload"
          description="An image-specific upload component with visual preview on hover."
          code={imageUploadCode}
        >
          <ImageUpload />
        </ComponentPreview>

        <ComponentPreview
          title="Compact Upload"
          description="A minimal inline file upload with a clean, compact design."
          code={compactUploadCode}
        >
          <CompactUpload />
        </ComponentPreview>
      </div>
    </div>
  );
}
