"use client";

import { useState } from "react";
import { Ban, Check, Eye, PauseCircle, RotateCcw, X } from "lucide-react";
import DataTable from "@/components/dashboard/DataTable";
import PersonCell from "@/components/dashboard/PersonCell";
import RowMenu, { type RowMenuItem } from "@/components/dashboard/RowMenu";
import SearchInput from "@/components/dashboard/SearchInput";
import SelectFilter from "@/components/dashboard/SelectFilter";
import StatusTag from "@/components/dashboard/StatusTag";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate } from "@/lib/format";
import type { Account } from "@/lib/types";
import AccountSheet from "./AccountSheet";
import { getBanQuestion, getUnbanAction } from "./banActions";

const statusOptions = [
  { value: "", name: "Every status" },
  { value: "pending", name: "Pending" },
  { value: "approved", name: "Approved" },
  { value: "rejected", name: "Rejected" },
  { value: "suspended", name: "Suspended" },
];

export default function SellersTable({
  initialStatus,
}: {
  initialStatus: string;
}) {
  const [status, setStatus] = useState(initialStatus);
  const list = useList<Account>("/users", {
    role: "seller",
    sellerStatus: status,
  });
  const { run, ask, dialog } = useAction(list.reload);
  const [openId, setOpenId] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const showDetails = (id: string) => {
    setOpenId(id);
    setIsOpen(true);
  };

  // The menu depends on the seller's status now.
  const getMenuItems = (seller: Account) => {
    const { name, sellerStatus } = seller;
    const path = `/users/${seller._id}/seller-status`;
    const items: RowMenuItem[] = [
      { name: "See details", icon: Eye, onClick: () => showDetails(seller._id) },
    ];

    if (sellerStatus !== "approved") {
      items.push({
        name: sellerStatus === "suspended" ? "End suspension" : "Approve",
        icon: Check,
        onClick: () =>
          run({
            path,
            method: "PATCH",
            body: { status: "approved" },
            success: `${name} can sell now`,
          }),
      });
    }
    if (sellerStatus === "pending") {
      items.push({
        name: "Reject",
        icon: X,
        isDanger: true,
        onClick: () =>
          ask({
            title: `Reject ${name}?`,
            text: "They can still log in and buy, but they cannot sell. You can approve them later.",
            button: "Reject seller",
            path,
            method: "PATCH",
            body: { status: "rejected" },
            success: `${name} was rejected`,
          }),
      });
    }
    if (sellerStatus === "approved") {
      items.push({
        name: "Suspend",
        icon: PauseCircle,
        isDanger: true,
        onClick: () =>
          ask({
            title: `Suspend ${name}?`,
            text: "They can still log in and buy, but they cannot sell until you end the suspension.",
            button: "Suspend seller",
            path,
            method: "PATCH",
            body: { status: "suspended" },
            success: `${name} is suspended`,
          }),
      });
    }

    items.push(
      seller.isBanned
        ? {
            name: "Remove ban",
            icon: RotateCcw,
            onClick: () => run(getUnbanAction(seller)),
          }
        : {
            name: "Ban",
            icon: Ban,
            isDanger: true,
            onClick: () => ask(getBanQuestion(seller)),
          }
    );
    return items;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <SearchInput
          placeholder="Search name, email or business"
          value={list.text}
          onChange={list.changeText}
        />
        <SelectFilter
          label="Seller status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
      </div>

      <DataTable
        list={list}
        empty={{
          title: "No sellers yet",
          text: "People who register to sell will show up here.",
        }}
        columns={[
          {
            title: "Name",
            cell: (seller) => (
              <PersonCell
                name={seller.name}
                detail={seller.email}
                image={seller.profileImage}
                onClick={() => showDetails(seller._id)}
              />
            ),
          },
          {
            title: "Business",
            cell: (seller) => seller.businessName ?? "Not added",
          },
          { title: "Joined", cell: (seller) => formatDate(seller.createdAt) },
          {
            title: "Status",
            cell: (seller) => (
              <StatusTag
                status={
                  seller.isBanned ? "banned" : (seller.sellerStatus ?? "pending")
                }
              />
            ),
          },
          {
            title: "Actions",
            isRight: true,
            cell: (seller) => (
              <RowMenu label={seller.name} items={getMenuItems(seller)} />
            ),
          },
        ]}
      />

      <AccountSheet
        accountId={openId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
      {dialog}
    </div>
  );
}
