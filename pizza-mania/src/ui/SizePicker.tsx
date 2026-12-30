import { SIZES, type SizeId } from '../data/pizzas'

/** Tres círculos a escala real entre sí: el tamaño se entiende antes de leerlo. */
export function SizePicker({ value, onChange, name, label }: { value: SizeId; onChange: (s: SizeId) => void; name: string; label: string }) {
  return (
    <fieldset className="sizes">
      <legend className="sr">{label}</legend>
      {SIZES.map((s) => (
        <label key={s.id} className="size">
          <input type="radio" name={name} value={s.id} checked={value === s.id} onChange={() => onChange(s.id)} />
          <span className="size-c"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r={s.cm / 2.05} fill="none" stroke="currentColor" strokeWidth="1.6" /></svg><b>{s.id}</b></span>
          <span className="size-t"><span className="sr">{s.name}, </span>{s.cm} cm</span>
        </label>
      ))}
    </fieldset>
  )
}
