"use client";

import { useState } from "react";
import FilterTabs from "@/components/dashboard/FilterTabs";
import ApplicationsTable from "./ApplicationsTable";
import SellersTable from "./SellersTable";

export type SellersView = "sellers" | "applications";

type SellersPageProps = { initialView: SellersView; initialStatus: string };

// Two lists: people who are sellers, and buyers who asked to become one
export default function SellersPage({
  initialView,
  initialStatus,
}: SellersPageProps) {
  const [view, setView] = useState(initialView);

  return (
    <div className="space-y-4">
      <FilterTabs
        label="Which list"
        value={view}
        onChange={setView}
        options={[
          { value: "sellers", name: "Seller accounts" },
          { value: "applications", name: "Applications" },
        ]}
      />
      {view === "sellers" ? (
        <SellersTable initialStatus={initialStatus} />
      ) : (
        <ApplicationsTable />
      )}
    </div>
  );
}
