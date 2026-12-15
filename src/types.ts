export type Recipe = {
  id: string;
  title: string;
  category: string;
  minutes: number;
  kcal: number;
  protein: number;
  cost: number;
  keys: string[];
  ingredients: string[];
  steps: string[];
  note: string;
};

export type Exercise = {
  id: string;
  name: string;
  focus: string;
  equipment: string;
  sets: string;
  steps: string[];
  mistakes: string[];
  videoSearch: string;
};

export type WeightEntry = { id: string; date: string; value: number };
