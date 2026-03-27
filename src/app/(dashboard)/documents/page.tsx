"use client";

import { UploadZone } from "@/components/documents/UploadZone";
import { DocumentSidebar } from "@/components/documents/DocumentSidebar";
import { DocumentViewer } from "@/components/documents/DocumentViewer";

export default function DocumentsPage() {
  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Document Intelligence Hub</h2>
          <p className="text-slate-500 text-sm font-medium mt-1">Upload, manage, and analyze institutional records with AI.</p>
        </div>
      </div>

      <UploadZone />

      <div className="flex gap-10">
        <DocumentSidebar />
        <DocumentViewer />
      </div>
    </div>
  );
}
