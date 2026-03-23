import { Card } from "./ui/card";

type Props = {
  title: string;
  value: number;
};

export const SummaryCard = ({ title, value }: Props) => (
  <Card className="text-center">
    <p className="text-xs uppercase tracking-wide text-slate-400">{title}</p>
    <p className="mt-2 text-3xl font-bold text-white">{value}</p>
  </Card>
);
