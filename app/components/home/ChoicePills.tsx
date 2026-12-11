interface ChoicePillsProps {
  name: string;
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  stacked?: boolean;
}

/** A required radio group shown as pill buttons. `stacked` lays long options out one per row. */
export default function ChoicePills({
  name,
  legend,
  options,
  value,
  onChange,
  stacked = false,
}: ChoicePillsProps) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className={stacked ? 'choices choices-stack' : 'choices'}>
        {options.map((option) => (
          <label key={option} className="choice">
            <input
              required
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
