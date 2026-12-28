"use client";

import { ErrorMessage } from "@/components/dashboard/Messages";
import DetailList from "@/components/dashboard/DetailList";
import PersonCell from "@/components/dashboard/PersonCell";
import StatusTag from "@/components/dashboard/StatusTag";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/useApi";
import { formatDate, formatMoney } from "@/lib/format";
import type { AccountDetails } from "@/lib/types";

type AccountSheetProps = {
  accountId: string;
  isOpen: boolean;
  onClose: () => void;
};

// A panel from the right with everything about one buyer or seller
export default function AccountSheet({
  accountId,
  isOpen,
  onClose,
}: AccountSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full! overflow-y-auto p-6 text-base sm:max-w-lg!">
        <SheetTitle className="text-xl font-bold">Account details</SheetTitle>
        {accountId && <Details key={accountId} accountId={accountId} />}
      </SheetContent>
    </Sheet>
  );
}

function Details({ accountId }: { accountId: string }) {
  const { data, error, reload } = useApi<AccountDetails>(`/users/${accountId}`);

  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!data) {
    return (
      <div aria-label="Loading" className="space-y-4">
        <Skeleton className="h-12" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
    );
  }

  const { user, orders, listings, sales } = data;
  const isSeller = user.role === "seller";

  return (
    <div className="space-y-7">
      <PersonCell name={user.name} detail={user.email} image={user.profileImage} />

      <DetailList
        items={[
          { name: "Joined", value: formatDate(user.createdAt) },
          { name: "Phone", value: user.phone },
          { name: "Address", value: user.address },
          { name: "Business", value: user.businessName },
          { name: "About the business", value: user.businessDescription },
          {
            name: "Status",
            value: (
              <StatusTag
                status={user.isBanned ? "banned" : (user.sellerStatus ?? "active")}
              />
            ),
          },
        ]}
      />

      {isSeller && (
        <section>
          <h3 className="font-heading text-lg font-bold">Sales</h3>
          <p className="mt-1">
            {formatMoney(sales.revenue)} from {sales.count} paid orders
          </p>
        </section>
      )}

      {isSeller && (
        <ItemList
          title="Newest listings"
          emptyText="No listings yet."
          items={listings.map((listing) => ({
            id: listing._id,
            name: listing.title,
            price: listing.price,
            status: listing.status,
          }))}
        />
      )}

      <ItemList
        title="Newest orders"
        emptyText="Has not bought anything yet."
        items={orders.map((order) => ({
          id: order._id,
          name: order.listing?.title ?? "Removed listing",
          price: order.amount,
          status: order.status,
        }))}
      />
    </div>
  );
}

type ItemListProps = {
  title: string;
  emptyText: string;
  items: { id: string; name: string; price: number; status: string }[];
};

function ItemList({ title, emptyText, items }: ItemListProps) {
  return (
    <section>
      <h3 className="font-heading text-lg font-bold">{title}</h3>
      {items.length === 0 && (
        <p className="mt-1 text-muted-foreground">{emptyText}</p>
      )}
      <ul className="mt-1 divide-y">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-3">
            <span className="min-w-0 flex-1">
              <span className="block truncate">{item.name}</span>
              <span className="text-sm text-muted-foreground">
                {formatMoney(item.price)}
              </span>
            </span>
            <StatusTag status={item.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}
