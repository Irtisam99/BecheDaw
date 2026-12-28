// What our Express server sends back.

export type Page<T> = { items: T[]; total: number; page: number; pages: number };

export type SellerStatus = "pending" | "approved" | "rejected" | "suspended";

export type Person = {
  _id: string;
  name: string;
  email: string;
  profileImage?: string | null;
};

export type Account = Person & {
  role: "user" | "seller" | "admin";
  sellerStatus: SellerStatus | null;
  isBanned?: boolean;
  phone?: string;
  address?: string;
  businessName?: string;
  businessDescription?: string;
  createdAt: string;
};

export type SellerApplication = {
  _id: string;
  user?: Person;
  businessName: string;
  businessDescription: string;
  nidOrDocument: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export type Category = {
  _id: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
  createdAt: string;
};

export type ListingStatus = "pending" | "active" | "rejected" | "sold";

export type Listing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: string;
  location: string;
  status: ListingStatus;
  isFeatured: boolean;
  views: number;
  seller?: Person;
  category?: { name: string };
  createdAt: string;
};

// What a listing card on the website shows
export type ListingCardData = Pick<
  Listing,
  | "_id"
  | "title"
  | "description"
  | "images"
  | "price"
  | "condition"
  | "location"
  | "category"
>;

export type PopularCategory = Category & { listingCount: number };

export type Testimonial = {
  _id: string;
  rating: number;
  comment: string;
  reviewer?: { name: string; profileImage?: string | null };
  listing?: { title: string };
};

export type Order = {
  _id: string;
  amount: number;
  status: string;
  paymentStatus: string;
  refundStatus?: "requested" | "approved" | "rejected";
  refundReason?: string;
  shippingAddress?: string;
  buyer?: Person;
  seller?: Person;
  listing?: { title: string; images?: string[] };
  createdAt: string;
};

export type Payment = {
  _id: string;
  orderId: string;
  transactionId: string;
  amount: number;
  method: string;
  status: "pending" | "paid" | "failed" | "refunded";
  buyer?: Person;
  seller?: Person;
  createdAt: string;
};

export type Review = {
  _id: string;
  rating: number;
  comment: string;
  reviewer?: Person;
  seller?: Person;
  listing?: { title: string };
  createdAt: string;
};

export type AccountDetails = {
  user: Account;
  orders: Order[];
  listings: Pick<Listing, "_id" | "title" | "price" | "status" | "images">[];
  sales: { count: number; revenue: number };
};

export type AdminStats = {
  totals: {
    users: number;
    sellers: number;
    listings: number;
    orders: number;
    revenue: number;
  };
  sellerStatuses: Partial<Record<SellerStatus, number>>;
  listingStatuses: Partial<Record<ListingStatus, number>>;
  applicationStatuses: Partial<Record<SellerApplication["status"], number>>;
  waiting: {
    sellers: number;
    applications: number;
    listings: number;
    refunds: number;
  };
  monthly: {
    month: string;
    listings: number;
    orders: number;
    revenue: number;
    approvals: number;
  }[];
  popularCategories: { _id: string; name?: string; count: number }[];
  topSellers: {
    _id: string;
    name?: string;
    profileImage?: string | null;
    orders: number;
    revenue: number;
    listings: number;
  }[];
};
