import { useEffect, useRef, useState } from 'preact/hooks';
import type { TargetedEvent } from 'preact';
import { birthArcano, reductionSteps, yearArcano } from '../../lib/arcano/personal';
import { getArcana } from '../../lib/matrix/interpretations';
import { arcanoUrl } from '../../lib/arcanoUrl';
import { YEAR_THEMES } from '../../data/interpretations/yearThemes';

const CURRENT_YEAR = new Date().getFullYear();
const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const BIRTH_YEARS = Array.from({ length: CURRENT_YEAR - 1900 + 1 }, (_, i) => CURRENT_YEAR - i);

type Mode = 'nacimiento' | 'anio';

interface Props {
  mode: Mode;
  /** Default year for the "arcano del año" mode. */
  defaultTargetYear?: number;
}

interface Result {
  arcano: number;
  total: number;
  parts: number[];
  targetYear?: number;
}

export default function ArcanoCalculator({ mode, defaultTargetYear = CURRENT_YEAR }: Props) {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [targetYear, setTargetYear] = useState(String(defaultTargetYear));
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const targetYears = [defaultTargetYear - 1, defaultTargetYear, defaultTargetYear + 1];

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  function handleSubmit(event: TargetedEvent<HTMLFormElement, Event>) {
    event.preventDefault();
    const d = Number(day);
    const m = Number(month);
    if (!d || !m || (mode === 'nacimiento' && !year)) {
      setError(mode === 'nacimiento' ? 'Elige tu día, mes y año de nacimiento.' : 'Elige tu día y mes de nacimiento.');
      return;
    }
    if (mode === 'nacimiento') {
      const y = Number(year);
      const date = new Date(y, m - 1, d);
      if (date.getMonth() !== m - 1) {
        setError('Esa fecha no existe. Revisa el día y el mes.');
        return;
      }
      setError(null);
      setResult({ arcano: birthArcano(d, m, y), total: d + m + y, parts: [d, m, y] });
    } else {
      if (new Date(2024, m - 1, d).getMonth() !== m - 1) {
        setError('Esa fecha no existe. Revisa el día y el mes.');
        return;
      }
      const ty = Number(targetYear);
      setError(null);
      setResult({ arcano: yearArcano(d, m, ty), total: d + m + ty, parts: [d, m, ty], targetYear: ty });
    }
  }

  const arcana = result ? getArcana(result.arcano) : null;
  const steps = result ? reductionSteps(result.total) : [];

  return (
    <div class="calculator-wrapper">
      <div class="calculator-card">
        <div class="calculator-inner">
          <form class="calculator-form" noValidate onSubmit={handleSubmit}>
            <div class="input-row">
              <div class="input-group">
                <span id="arcano-date-label" class="input-label">
                  {mode === 'nacimiento' ? 'Tu fecha de nacimiento' : 'Tu cumpleaños'}
                </span>
                <div role="group" aria-labelledby="arcano-date-label" class="date-selects">
                  <select aria-label="Día" required value={day} onInput={(e) => setDay((e.target as HTMLSelectElement).value)}>
                    <option value="" disabled>Día</option>
                    {DAYS.map((d) => <option value={d}>{d}</option>)}
                  </select>
                  <select aria-label="Mes" required value={month} onInput={(e) => setMonth((e.target as HTMLSelectElement).value)}>
                    <option value="" disabled>Mes</option>
                    {MONTHS.map((label, i) => <option value={i + 1}>{label}</option>)}
                  </select>
                  {mode === 'nacimiento' ? (
                    <select aria-label="Año" required value={year} onInput={(e) => setYear((e.target as HTMLSelectElement).value)}>
                      <option value="" disabled>Año</option>
                      {BIRTH_YEARS.map((y) => <option value={y}>{y}</option>)}
                    </select>
                  ) : (
                    <select aria-label="Año a consultar" value={targetYear} onInput={(e) => setTargetYear((e.target as HTMLSelectElement).value)}>
                      {targetYears.map((y) => <option value={y}>{y}</option>)}
                    </select>
                  )}
                </div>
              </div>
            </div>
            {error && <p class="calculator-error" role="alert">{error}</p>}
            <button type="submit" class="calculate-btn">
              {mode === 'nacimiento' ? 'Calcular mi arcano de nacimiento →' : `Calcular mi arcano ${targetYear} →`}
            </button>
          </form>
        </div>
      </div>

      {result && arcana && (
        <div class="results-section">
          <div
            ref={resultRef}
            tabIndex={-1}
            aria-live="polite"
            class="rounded-2xl border border-accent/40 bg-white p-6 shadow-sm sm:p-8"
          >
            <p class="text-sm font-semibold uppercase tracking-wide text-accent">
              {mode === 'nacimiento' ? 'Tu arcano de nacimiento' : `Tu arcano del año ${result.targetYear}`}
            </p>
            <h2 class="mt-2 font-heading text-3xl font-bold text-ink">
              Arcano {result.arcano}: {arcana.name}
            </h2>
            <p class="mt-4 text-lg text-ink">
              {mode === 'anio' ? YEAR_THEMES[result.arcano] : arcana.general}
            </p>
            <dl class="mt-6 grid gap-4 text-ink-muted sm:grid-cols-2">
              <div>
                <dt class="font-semibold text-ink">En el amor</dt>
                <dd>{arcana.love}</dd>
              </div>
              <div>
                <dt class="font-semibold text-ink">En el trabajo</dt>
                <dd>{arcana.career}</dd>
              </div>
              <div>
                <dt class="font-semibold text-ink">Tu don</dt>
                <dd>{arcana.gift}</dd>
              </div>
              <div>
                <dt class="font-semibold text-ink">Lo que conviene vigilar</dt>
                <dd>{arcana.shadow}</dd>
              </div>
            </dl>
            <p class="mt-6 rounded-xl bg-surface-alt px-4 py-3 text-sm text-ink-muted">
              Así se calculó: {result.parts.join(' + ')} = {steps.join(' → ')}
              {steps.length > 1 ? ' (se suman los dígitos hasta llegar a 22 o menos).' : '.'}
            </p>
            <div class="mt-6 flex flex-wrap gap-4 font-medium">
              <a href={arcanoUrl(result.arcano)} class="text-primary hover:underline">
                Leer el significado completo del Arcano {result.arcano} →
              </a>
              <a href="/" class="text-primary hover:underline">
                Calcular tu Matriz del Destino completa →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
