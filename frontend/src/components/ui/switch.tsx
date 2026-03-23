type Props = {
  checked: boolean;
  onToggle: () => void;
};

export const Switch = ({ checked, onToggle }: Props) => (
  <button
    type="button"
    onClick={onToggle}
    className={`relative h-7 w-12 rounded-full border transition ${
      checked ? "border-emerald-400/70 bg-emerald-500" : "border-white/20 bg-slate-700"
    }`}
  >
    <span
      className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${checked ? "left-6" : "left-1"}`}
    />
  </button>
);
