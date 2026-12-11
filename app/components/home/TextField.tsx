interface TextFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  optional?: boolean;
  type?: 'text' | 'email' | 'tel';
  inputMode?: 'numeric';
  autoComplete?: string;
  placeholder?: string;
}

/** A labelled single-line input; required unless marked optional. */
export default function TextField({
  name,
  label,
  value,
  onChange,
  optional = false,
  type,
  inputMode,
  autoComplete,
  placeholder,
}: TextFieldProps) {
  return (
    <label>
      <span>
        {label}
        {optional && (
          <>
            {' '}
            <em className="optional">(optional)</em>
          </>
        )}
      </span>
      <input
        required={!optional}
        type={type}
        name={name}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
