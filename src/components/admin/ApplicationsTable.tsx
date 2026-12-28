"use client";

import { useState } from "react";
import DataTable from "@/components/dashboard/DataTable";
import PersonCell from "@/components/dashboard/PersonCell";
import SearchInput from "@/components/dashboard/SearchInput";
import SelectFilter from "@/components/dashboard/SelectFilter";
import StatusTag from "@/components/dashboard/StatusTag";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate } from "@/lib/format";
import type { SellerApplication } from "@/lib/types";
import DecisionButtons from "./DecisionButtons";

const statusOptions = [
  { value: "pending", name: "Pending" },
  { value: "approved", name: "Approved" },
  { value: "rejected", name: "Rejected" },
  { value: "", name: "Every status" },
];

export default function ApplicationsTable() {
  const [status, setStatus] = useState("pending");
  const list = useList<SellerApplication>("/seller-applications", { status });
  const { run, ask, isBusy, dialog } = useAction(list.reload);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <SearchInput
          placeholder="Search name or business"
          value={list.text}
          onChange={list.changeText}
        />
        <SelectFilter
          label="Application status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
      </div>

      <DataTable
        // With only the first filter and no search, an empty list means "all done".
        list={{ ...list, isFiltered: list.text !== "" || status !== "pending" }}
        empty={{
          title: "Nothing to review",
          text: "New applications will show up here.",
        }}
        columns={[
          {
            title: "Name",
            cell: (item) => (
              <PersonCell
                name={item.user?.name}
                detail={item.user?.email}
                image={item.user?.profileImage}
              />
            ),
          },
          {
            title: "Business",
            cell: (item) => (
              <div className="max-xl:text-right">
                <p className="font-medium">{item.businessName}</p>
                <p className="text-sm text-muted-foreground xl:line-clamp-2">
                  {item.businessDescription}
                </p>
              </div>
            ),
          },
          {
            title: "Document",
            cell: (item) => (
              <a
                href={item.nidOrDocument}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                Open
              </a>
            ),
          },
          { title: "Sent", cell: (item) => formatDate(item.createdAt) },
          {
            title: "Decision",
            isRight: true,
            cell: (item) =>
              item.status === "pending" ? (
                <DecisionButtons
                  isBusy={isBusy}
                  onApprove={() =>
                    run({
                      path: `/seller-applications/${item._id}`,
                      method: "PATCH",
                      body: { status: "approved" },
                      success: `${item.businessName} can sell now`,
                    })
                  }
                  onReject={() =>
                    ask({
                      title: `Reject ${item.businessName}?`,
                      text: "They get a message about it. They can still buy, and they can apply again.",
                      button: "Reject application",
                      path: `/seller-applications/${item._id}`,
                      method: "PATCH",
                      body: { status: "rejected" },
                      success: `${item.businessName} was rejected`,
                    })
                  }
                />
              ) : (
                <StatusTag status={item.status} />
              ),
          },
        ]}
      />
      {dialog}
    </div>
  );
}
