import { Customer } from "../types";
import { Card } from "./ui/card";
import { MealToggle } from "./MealToggle";

type Props = {
  customer: Customer;
  onToggleMeal: (mealType: "breakfast" | "lunch" | "dinner", value: boolean) => void;
};

export const CustomerCard = ({ customer, onToggleMeal }: Props) => {
  const meal = customer.todayMeal || { breakfast: false, lunch: false, dinner: false };

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-base font-semibold text-white">{customer.name}</p>
          <p className="text-xs text-slate-400">{customer.phone}</p>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
          Active
        </span>
      </div>
      <MealToggle label="Breakfast" checked={meal.breakfast} onChange={(v) => onToggleMeal("breakfast", v)} />
      <MealToggle label="Lunch" checked={meal.lunch} onChange={(v) => onToggleMeal("lunch", v)} />
      <MealToggle label="Dinner" checked={meal.dinner} onChange={(v) => onToggleMeal("dinner", v)} />
    </Card>
  );
};
