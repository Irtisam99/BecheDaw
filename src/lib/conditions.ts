// The four conditions a product can have
export const conditions = [
  { value: "new", name: "New", text: "Never used" },
  { value: "like-new", name: "Like new", text: "No marks at all" },
  { value: "used", name: "Used", text: "Works, with small marks" },
  { value: "refurbished", name: "Refurbished", text: "Repaired and tested" },
];

export const getConditionName = (value: string) =>
  conditions.find((condition) => condition.value === value)?.name ?? value;
