import type { ReactElement } from 'react';
import ReactSelect from 'react-select';
import type { SingleValue, StylesConfig } from 'react-select';

export type SelectOption = {
  readonly value: string;
  readonly label: string;
};

type SelectProps = {
  readonly label: string;
  readonly options: readonly SelectOption[];
  readonly value: string;
  readonly onChange: (value: string) => void;
};

const controlBg = 'rgba(255,255,255,0.05)';
const controlBorder = 'rgba(255,255,255,0.1)';
const menuBg = '#1a1d24';
const optionHoverBg = 'rgba(255,255,255,0.05)';
const optionSelectedBg = 'rgba(59,130,246,0.2)';
const optionSelectedText = 'rgb(147,197,253)';
const textPrimary = 'rgb(226,232,240)';
const textMuted = 'rgb(148,163,184)';

type ControlState = { isFocused: boolean };
type OptionState = { isSelected: boolean; isFocused: boolean };

const selectStyles: StylesConfig<SelectOption, false> = {
  control: (
    base: Record<string, unknown>,
    state: ControlState & Record<string, unknown>,
  ) => ({
    ...base,
    minHeight: 42,
    backgroundColor: controlBg,
    borderColor: state.isFocused ? 'rgba(59,130,246,0.5)' : controlBorder,
    borderRadius: 6,
    boxShadow: 'none',
    '&:hover': {
      borderColor: controlBorder,
      backgroundColor: 'rgba(255,255,255,0.08)',
    },
  }),
  singleValue: (base: Record<string, unknown>) => ({
    ...base,
    color: textPrimary,
    fontSize: 14,
  }),
  input: (base: Record<string, unknown>) => ({
    ...base,
    color: textPrimary,
    fontSize: 14,
  }),
  placeholder: (base: Record<string, unknown>) => ({
    ...base,
    color: textMuted,
  }),
  dropdownIndicator: (base: Record<string, unknown>) => ({
    ...base,
    color: textMuted,
    padding: 8,
  }),
  indicatorSeparator: () => ({ display: 'none' }),
  menu: (base: Record<string, unknown>) => ({
    ...base,
    backgroundColor: menuBg,
    border: `1px solid ${controlBorder}`,
    borderRadius: 6,
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    zIndex: 9999,
  }),
  menuList: (base: Record<string, unknown>) => ({
    ...base,
    padding: 4,
    maxHeight: 280,
  }),
  option: (
    base: Record<string, unknown>,
    state: OptionState & Record<string, unknown>,
  ) => ({
    ...base,
    fontSize: 14,
    color: state.isSelected ? optionSelectedText : textPrimary,
    backgroundColor: state.isSelected
      ? optionSelectedBg
      : state.isFocused
        ? optionHoverBg
        : 'transparent',
    borderRadius: 4,
    padding: '8px 12px',
    cursor: 'pointer',
  }),
};

export function Select({
  label,
  options,
  value,
  onChange,
}: SelectProps): ReactElement {
  const selectedOption = options.find((o) => o.value === value) ?? null;

  function handleChange(option: SingleValue<SelectOption>): void {
    onChange(option?.value ?? '');
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <ReactSelect<SelectOption>
        options={[...options]}
        value={selectedOption}
        onChange={handleChange}
        styles={selectStyles}
        isClearable={false}
        menuPortalTarget={document.body}
        menuPosition="fixed"
        classNamePrefix="explain-select"
      />
    </div>
  );
}
