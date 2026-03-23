import { Switch } from "./ui/switch";

type Props = {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

export const MealToggle = ({ label, checked, onChange }: Props) => (
  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
    <span className="text-sm font-medium text-slate-100">{label}</span>
    <Switch checked={checked} onToggle={() => onChange(!checked)} />
  </div>
);
