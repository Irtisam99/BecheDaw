"use client";

import { useState } from "react";
import { Ban, Eye, RotateCcw, Store } from "lucide-react";
import DataTable from "@/components/dashboard/DataTable";
import PersonCell from "@/components/dashboard/PersonCell";
import RowMenu from "@/components/dashboard/RowMenu";
import SearchInput from "@/components/dashboard/SearchInput";
import StatusTag from "@/components/dashboard/StatusTag";
import { useAction } from "@/hooks/useAction";
import { useList } from "@/hooks/useList";
import { formatDate } from "@/lib/format";
import type { Account } from "@/lib/types";
import AccountSheet from "./AccountSheet";
import { getBanQuestion, getUnbanAction } from "./banActions";

export default function UsersTable() {
  const list = useList<Account>("/users", { role: "user" });
  const { run, ask, dialog } = useAction(list.reload);
  const [openId, setOpenId] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const showDetails = (id: string) => {
    setOpenId(id);
    setIsOpen(true);
  };

  return (
    <div className="space-y-4">
      <SearchInput
        placeholder="Search by name or email"
        value={list.text}
        onChange={list.changeText}
      />

      <DataTable
        list={list}
        empty={{
          title: "No users yet",
          text: "People who register to buy will show up here.",
        }}
        columns={[
          {
            title: "Name",
            cell: (user) => (
              <PersonCell
                name={user.name}
                detail={user.email}
                image={user.profileImage}
                onClick={() => showDetails(user._id)}
              />
            ),
          },
          { title: "Joined", cell: (user) => formatDate(user.createdAt) },
          {
            title: "Status",
            cell: (user) => (
              <StatusTag status={user.isBanned ? "banned" : "active"} />
            ),
          },
          {
            title: "Actions",
            isRight: true,
            cell: (user) => (
              <RowMenu
                label={user.name}
                items={[
                  {
                    name: "See details",
                    icon: Eye,
                    onClick: () => showDetails(user._id),
                  },
                  {
                    name: "Make a seller",
                    icon: Store,
                    onClick: () =>
                      run({
                        path: `/users/${user._id}/promote`,
                        method: "PATCH",
                        success: `${user.name} is a seller now`,
                      }),
                  },
                  user.isBanned
                    ? {
                        name: "Remove ban",
                        icon: RotateCcw,
                        onClick: () => run(getUnbanAction(user)),
                      }
                    : {
                        name: "Ban",
                        icon: Ban,
                        isDanger: true,
                        onClick: () => ask(getBanQuestion(user)),
                      },
                ]}
              />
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
