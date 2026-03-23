import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { MealEntry, User } from "../types";
import { Navbar } from "../components/Navbar";
import { Card } from "../components/ui/card";
import { SummaryCard } from "../components/SummaryCard";

type Props = {
  user: User;
  onLogout: () => void;
};

type Summary = {
  breakfasts: number;
  lunches: number;
  dinners: number;
  totalMeals: number;
  entries: number;
};

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

export const CustomerDashboard = ({ user, onLogout }: Props) => {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));

  const { data: summary } = useQuery({
    queryKey: ["summary", user.id, month],
    queryFn: async () => (await api.get(`/api/meals/summary/${user.id}?month=${month}`)).data as Summary,
  });

  const { data: meals = [] } = useQuery({
    queryKey: ["meals", user.id],
    queryFn: async () => (await api.get(`/api/meals/${user.id}`)).data as MealEntry[],
  });

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={onLogout} />
      <main className="mx-auto w-full max-w-4xl space-y-4 px-4 py-4">
        <Card className="space-y-2">
          <p className="text-sm text-slate-400">Select Month</p>
          <input
            type="month"
            className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </Card>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <SummaryCard title="Breakfast" value={summary?.breakfasts || 0} />
          <SummaryCard title="Lunch" value={summary?.lunches || 0} />
          <SummaryCard title="Dinner" value={summary?.dinners || 0} />
          <SummaryCard title="Total" value={summary?.totalMeals || 0} />
        </div>

        <Card className="space-y-3">
          <h2 className="text-base font-semibold text-white">Meal History</h2>
          {meals.length === 0 ? (
            <p className="text-sm text-slate-400">No meals found.</p>
          ) : (
            <div className="space-y-2">
              {meals.map((meal) => (
                <div key={meal._id} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100">
                  {formatDate(meal.date)} {"->"} B {meal.breakfast ? "✅" : "❌"} L {meal.lunch ? "✅" : "❌"} D{" "}
                  {meal.dinner ? "✅" : "❌"}
                </div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};
