export interface CheckboxProps {
  label?: string;
  id?: string; // Agregar esta prop
}

export const Checkbox = ({ label, id, ...props }: CheckboxProps) => {
  // Generar ID único si no se proporciona
  const checkboxId =
    id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <label
      htmlFor={checkboxId} // Conectar label con input
      className="flex gap-4 items-center cursor-pointer group [&:has(input:checked)_span]:line-through [&:has(input:checked)_span]:text-text-primary/50"
    >
      <div className="flex relative justify-center items-center">
        <input
          id={checkboxId} // Conectar input con label
          type="checkbox"
          className="w-4 h-4 rounded border-2 appearance-none border-medium-grey/24 bg-surface-input checked:bg-main-purple checked:border-main-purple"
          {...props}
        />
        <svg
          className="absolute opacity-0 [input:checked+&]:opacity-100"
          viewBox="0 0 10 8"
          fill="none"
          width="10"
          height="8"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.27588 3.06593L4.03234 5.82239L9.03234 0.822388"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      </div>
      {label && (
        <span className="text-xs font-bold text-text-primary font-plus-jakarta-sans group-hover:text-lines-dark">
          {label}
        </span>
      )}
    </label>
  );
};
