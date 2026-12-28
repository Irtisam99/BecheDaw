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
  categoryId: string;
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

// One message in the chat with the assistant. Its answers can have items.
export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  listings?: ListingCardData[];
};

export type CategoryWithCount = Category & { listingCount: number };

export type Testimonial = {
  _id: string;
  rating: number;
  comment: string;
  reviewer?: { name: string; profileImage?: string | null };
  listing?: { title: string };
};

// Everything on the page of one listing
export type ListingDetails = Omit<ListingCardData, "category"> & {
  status: "active" | "sold";
  views: number;
  createdAt: string;
  category?: { _id: string; name: string };
  seller: {
    _id: string;
    name: string;
    profileImage?: string | null;
    businessName?: string;
    businessDescription?: string;
    createdAt?: string;
    rating: { average: number; count: number };
    listingCount: number;
  };
  reviews: (Testimonial & { createdAt: string })[];
  similar: ListingCardData[];
};

export type SavedListing = ListingCardData & { status: ListingStatus };

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type Order = {
  _id: string;
  listingId: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
  refundStatus?: "requested" | "approved" | "rejected";
  refundReason?: string;
  shippingName?: string;
  shippingPhone?: string;
  shippingAddress?: string;
  buyer?: Person;
  seller?: Person;
  listing?: { title: string; images?: string[] };
  review?: { rating: number; comment: string; createdAt: string };
  createdAt: string;
  shippedAt?: string;
  deliveredAt?: string;
};

// The order details page shows more than a table row.
export type OrderDetails = Omit<Order, "seller" | "buyer" | "listing"> & {
  buyer?: Person & { phone?: string };
  seller?: Person & { phone?: string; businessName?: string };
  listing?: Pick<
    Listing,
    "title" | "images" | "description" | "condition" | "location"
  >;
  payment?: { transactionId: string; method: string; createdAt: string };
};

export type Sale = Omit<Order, "buyer"> & { buyer?: Person & { phone?: string } };

export type Payment = {
  _id: string;
  orderId: string;
  transactionId: string;
  amount: number;
  method: string;
  status: "pending" | "paid" | "failed" | "refunded";
  buyer?: Person;
  seller?: Person;
  listing?: { title: string };
  createdAt: string;
};

export type Review = {
  _id: string;
  rating: number;
  comment: string;
  reviewer?: Person;
  seller?: Person;
  listing?: { title: string; images?: string[] };
  createdAt: string;
};

export type Notification = {
  _id: string;
  message: string;
  isRead: boolean;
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

export type SellerStats = {
  listingStatuses: Partial<Record<ListingStatus, number>>;
  orderStatuses: Partial<Record<OrderStatus, number>>;
  totals: { listings: number; orders: number; revenue: number };
  waiting: { toShip: number; refunds: number; rejected: number };
  rating: { average: number; count: number };
  monthly: { month: string; orders: number; revenue: number }[];
  popularListings: Pick<
    Listing,
    "_id" | "title" | "images" | "price" | "views"
  >[];
  recentOrders: Order[];
};

export type BuyerStats = {
  totals: { orders: number; spent: number; wishlist: number; reviews: number };
  waiting: { onTheWay: number; toReview: number };
  monthly: { month: string; spent: number }[];
  recentOrders: Order[];
  recentReviews: Review[];
};
