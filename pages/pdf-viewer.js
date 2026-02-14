"use client";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

// ✅ Dynamically import PdfViewer with SSR disabled
const PdfViewer = dynamic(() => import("../components/PdfViewer"), {
  ssr: false,
});

export default function PdfViewerPage() {
  const router = useRouter();
  const { file } = router.query; // e.g. /pdf-viewer?file=bill.pdf

  if (!file) return <p className="text-center mt-8">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      {/* Title
      <h1 className="text-xl font-bold mb-6">Blouses Design by Vougish</h1> */}

      {/* Back Button */}
      <div className="w-full max-w-4xl flex justify-start mb-4">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={() => router.back()}
        >
          🔙 Back
        </button>
      </div>

      {/* ✅ Centered PDF Section */}
      <div className="w-full flex justify-center">
        <div className="bg-white shadow-md rounded-lg p-4 max-w-4xl w-full flex justify-center">
          <PdfViewer file={file} />
        </div>
      </div>
    </div>
  );
}
