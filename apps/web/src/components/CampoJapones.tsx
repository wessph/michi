// Japanese input. Uses the system IME; Enter while composing is ignored; submits only after compositionend.
// Optional romaji→kana converter for devices without a Japanese keyboard.
import { useRef, useState } from 'react';
import { romajiToKana } from '../romaji';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (v: string, compositionCompleted: boolean) => void;
  disabled?: boolean;
  label: string;
  latin?: boolean; // TEXT_LATIN_ALLOWED: plain field, no converter
  placeholder?: string;
  actions?: React.ReactNode; // extra buttons next to "Verificar"
  submitLabel?: string;
}

const CONVERTER_KEY = 'michi-romaji';

export function CampoJapones({ value, onChange, onSubmit, disabled, label, latin, placeholder = '日本語で書いてください', actions, submitLabel = 'Verificar' }: Props) {
  const composing = useRef(false);
  const [convert, setConvert] = useState(() => localStorage.getItem(CONVERTER_KEY) === '1');
  const [kata, setKata] = useState(false);

  const change = (raw: string) => onChange(convert && !latin ? romajiToKana(raw, { katakana: kata }) : raw);
  const submit = () => {
    if (disabled) return;
    const v = convert && !latin ? romajiToKana(value, { katakana: kata, final: true }) : value;
    if (v !== value) onChange(v);
    if (v.trim()) onSubmit(v, !composing.current);
  };

  return (
    <div className="stack">
      <input
        className="inp"
        lang={latin ? undefined : 'ja'}
        aria-label={label}
        value={value}
        placeholder={latin ? undefined : placeholder}
        disabled={disabled}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint="send"
        onCompositionStart={() => (composing.current = true)}
        onCompositionEnd={(e) => {
          composing.current = false;
          change((e.target as HTMLInputElement).value);
        }}
        onChange={(e) => {
          // During composition the IME owns the text; take it as is.
          if (composing.current || (e.nativeEvent as InputEvent).isComposing) onChange(e.target.value);
          else change(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Enter') return;
          if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) return; // confirming the IME candidate
          e.preventDefault();
          submit();
        }}
      />
      {!latin && (
        <div className="wrap small mut">
          <label className="toggle">
            <input
              type="checkbox"
              checked={convert}
              onChange={(e) => {
                setConvert(e.target.checked);
                localStorage.setItem(CONVERTER_KEY, e.target.checked ? '1' : '0');
              }}
            />
            Converter romaji em kana
          </label>
          {convert && (
            <label className="toggle">
              <input type="checkbox" checked={kata} onChange={(e) => setKata(e.target.checked)} />
              Katakana
            </label>
          )}
        </div>
      )}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn pri" type="button" onClick={submit} disabled={disabled || !value.trim()}>
          {submitLabel}
        </button>
        {actions}
      </div>
    </div>
  );
}
