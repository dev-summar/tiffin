export type Role = "admin" | "customer";

export type User = {
  id: string;
  name: string;
  phone: string;
  role: Role;
};

export type MealEntry = {
  _id: string;
  customerId: string;
  date: string;
  breakfast: boolean;
  lunch: boolean;
  dinner: boolean;
};

export type Customer = {
  _id: string;
  name: string;
  phone: string;
  role: "customer";
  profile?: {
    address: string;
    planType: "monthly" | "per-meal";
  };
  todayMeal?: {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
  };
};
