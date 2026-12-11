interface TextAreaFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  rows?: number;
  placeholder?: string;
}

/** A labelled, required multi-line answer box. */
export default function TextAreaField({
  name,
  label,
  value,
  onChange,
  maxLength,
  rows = 3,
  placeholder,
}: TextAreaFieldProps) {
  return (
    <label>
      <span>{label}</span>
      <textarea
        required
        name={name}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
