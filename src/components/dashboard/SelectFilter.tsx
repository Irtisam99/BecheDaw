import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { cn } from "@/lib/utils";

type SelectFilterProps<T extends string> = {
  label: string;
  options: { value: T; name: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

export default function SelectFilter<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: SelectFilterProps<T>) {
  return (
    <NativeSelect
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
      className={cn(
        "[&_select]:h-11 [&_select]:bg-card [&_select]:pl-3.5 [&_select]:text-base",
        className
      )}
    >
      {options.map((option) => (
        <NativeSelectOption key={option.value} value={option.value}>
          {option.name}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
