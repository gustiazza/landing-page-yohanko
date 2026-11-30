import { Download } from "lucide-react";
import { company } from "../config";

function DownloadLink({ children, className = "" }) {
  return (
    <a
      href={company.profile.file}
      download={company.profile.downloadName}
      className={`inline-flex items-center gap-2 font-semibold underline underline-offset-4 ${className}`}
    >
      <Download size={18} aria-hidden="true" />
      {children}
    </a>
  );
}

export default DownloadLink;
