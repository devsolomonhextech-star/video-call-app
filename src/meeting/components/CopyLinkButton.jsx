import { useState } from "react";

import { Copy, CheckCheck } from "lucide-react";

export default function CopyLinkButton({ link }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
      <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wide">
        Meeting Link
      </p>
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 font-mono truncate">
          {link}
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            copied
              ? "bg-emerald-100 text-emerald-700"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {copied ? (
            <>
              <CheckCheck size={15} /> Copied
            </>
          ) : (
            <>
              <Copy size={15} /> Copy
            </>
          )}
        </button>
      </div>
    </div>
  );
}

