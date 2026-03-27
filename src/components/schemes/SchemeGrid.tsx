"use client";

import { SchemeCard } from "./SchemeCard";
import type { SchemeProps } from "./SchemeCard";

const schemesData: SchemeProps[] = [
  { id: "S1", title: "Jal Jeevan Mission", category: "Water Supply", progress: 75, budget: "₹12 Cr", beneficiaries: "15,000 Homes", status: "On Track" },
  { id: "S2", title: "Smart City Roads", category: "Infrastructure", progress: 42, budget: "₹45 Cr", beneficiaries: "City Wide", status: "Delayed" },
  { id: "S3", title: "Pradhan Mantri Awas Yoj.", category: "Housing", progress: 90, budget: "₹8 Cr", beneficiaries: "1,200 Families", status: "On Track" },
  { id: "S4", title: "Ayushman Bharat Expansion", category: "Healthcare", progress: 100, budget: "₹5 Cr", beneficiaries: "8,500 Individuals", status: "Completed" },
  { id: "S5", title: "Digital Literacy Drive", category: "Education", progress: 15, budget: "₹1.5 Cr", beneficiaries: "5,000 Students", status: "On Track" },
  { id: "S6", title: "Solar Subsidies (Phase 2)", category: "Energy", progress: 60, budget: "₹3 Cr", beneficiaries: "2,000 Homes", status: "On Track" },
];

export function SchemeGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {schemesData.map(scheme => (
        <SchemeCard key={scheme.id} scheme={scheme} />
      ))}
    </div>
  );
}
