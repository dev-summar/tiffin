import { FormEvent, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Customer } from "../types";
import { api } from "../services/api";
import { Navbar } from "../components/Navbar";
import { CustomerCard } from "../components/CustomerCard";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

type Props = {
  onLogout: () => void;
  userName: string;
};

export const AdminDashboard = ({ onLogout, userName }: Props) => {
  const queryClient = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    address: "",
    planType: "monthly",
  });

  const { data: customers = [], isLoading } = useQuery({
    queryKey: ["customers", selectedDate],
    queryFn: async () =>
      (await api.get(`/api/customers?date=${selectedDate}`)).data as Customer[],
  });

  const markMeal = useMutation({
    mutationFn: async ({
      customerId,
      breakfast,
      lunch,
      dinner,
    }: {
      customerId: string;
      breakfast: boolean;
      lunch: boolean;
      dinner: boolean;
    }) =>
      api.post("/api/meals/mark", {
        customerId,
        date: selectedDate,
        breakfast,
        lunch,
        dinner,
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["customers", selectedDate] }),
  });

  const addCustomer = useMutation({
    mutationFn: async () => api.post("/api/customers", form),
    onSuccess: () => {
      setShowModal(false);
      setForm({ name: "", phone: "", password: "", address: "", planType: "monthly" });
      queryClient.invalidateQueries({ queryKey: ["customers", selectedDate] });
    },
  });

  const handleToggle = (
    customer: Customer,
    mealType: "breakfast" | "lunch" | "dinner",
    value: boolean
  ) => {
    const meal = customer.todayMeal || { breakfast: false, lunch: false, dinner: false };
    markMeal.mutate({
      customerId: customer._id,
      breakfast: mealType === "breakfast" ? value : meal.breakfast,
      lunch: mealType === "lunch" ? value : meal.lunch,
      dinner: mealType === "dinner" ? value : meal.dinner,
    });
  };

  const todaysStats = useMemo(
    () =>
      customers.reduce(
        (acc, customer) => {
          if (customer.todayMeal?.breakfast) acc.breakfast += 1;
          if (customer.todayMeal?.lunch) acc.lunch += 1;
          if (customer.todayMeal?.dinner) acc.dinner += 1;
          return acc;
        },
        { breakfast: 0, lunch: 0, dinner: 0 }
      ),
    [customers]
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    addCustomer.mutate();
  };

  return (
    <div className="min-h-screen">
      <Navbar user={{ id: "admin", name: userName, phone: "", role: "admin" }} onLogout={onLogout} />
      <main className="mx-auto w-full max-w-4xl space-y-4 px-4 py-4">
        <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-400">Meals for {selectedDate}</p>
            <p className="text-sm font-semibold text-white">
              B {todaysStats.breakfast} / L {todaysStats.lunch} / D {todaysStats.dinner}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100"
            />
            <Button className="py-3" onClick={() => setShowModal(true)}>
              Add Customer
            </Button>
          </div>
        </Card>

        {isLoading ? (
          <Card className="text-slate-300">Loading customers...</Card>
        ) : (
          <div className="grid gap-3">
            {customers.map((customer) => (
              <CustomerCard
                key={customer._id}
                customer={customer}
                onToggleMeal={(mealType, value) => handleToggle(customer, mealType, value)}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <div className="fixed inset-0 z-20 flex items-end bg-black/55 p-4 md:items-center md:justify-center">
          <Card className="w-full max-w-md border-cyan-400/20">
            <form className="space-y-3" onSubmit={onSubmit}>
              <h2 className="text-lg font-semibold text-white">Add Customer</h2>
              <Input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              />
              <Input
                placeholder="Phone"
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
              />
              <Input
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              />
              <Input
                placeholder="Address"
                value={form.address}
                onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
              />
              <select
                className="w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100"
                value={form.planType}
                onChange={(e) => setForm((prev) => ({ ...prev, planType: e.target.value }))}
              >
                <option value="monthly">Monthly</option>
                <option value="per-meal">Per Meal</option>
              </select>
              <div className="flex gap-2">
                <Button type="button" variant="outline" className="w-full" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="w-full">
                  Save
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};
