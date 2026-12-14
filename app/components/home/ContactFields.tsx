import ChoicePills from './ChoicePills';
import TextField from './TextField';
import {
  LEVEL_OPTIONS,
  MENTORING_OPTIONS,
  type BookingFieldSetter,
  type BookingRequest,
} from './booking';

/** Contact details plus the two booking choices (level and mentoring). */
export default function ContactFields({
  form,
  onField,
}: {
  form: BookingRequest;
  onField: BookingFieldSetter;
}) {
  return (
    <>
      <TextField
        name="fullName"
        label="Full name"
        autoComplete="name"
        value={form.fullName}
        onChange={(v) => onField('fullName', v)}
      />
      <TextField
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={(v) => onField('email', v)}
      />
      <TextField
        name="phone"
        label="Phone number"
        type="tel"
        autoComplete="tel"
        value={form.phone}
        onChange={(v) => onField('phone', v)}
      />
      <TextField
        name="country"
        label="Country"
        autoComplete="country-name"
        value={form.country}
        onChange={(v) => onField('country', v)}
      />
      <TextField
        name="state"
        label="State"
        optional
        autoComplete="address-level1"
        value={form.state}
        onChange={(v) => onField('state', v)}
      />
      <ChoicePills
        name="level"
        legend="Going to"
        options={LEVEL_OPTIONS}
        value={form.level}
        onChange={(v) => onField('level', v)}
      />
      <ChoicePills
        name="mentoring"
        legend="Do you currently have a mentor?"
        options={MENTORING_OPTIONS}
        value={form.mentoring}
        onChange={(v) => onField('mentoring', v)}
      />
    </>
  );
}
