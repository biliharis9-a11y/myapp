import { MEDICAL_DISCLAIMER } from "@/data/constants";

interface Props {
  className?: string;
}

export function MedicalDisclaimer({ className = "" }: Props) {
  return (
    <div
      role="note"
      className={`bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-900 leading-relaxed ${className}`}
    >
      <strong>ご注意：</strong>
      {MEDICAL_DISCLAIMER}
    </div>
  );
}
