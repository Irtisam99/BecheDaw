import { termsSections } from "@/components/terms/termsSections";
import { conditions } from "../conditions";

// Everything the chatbot knows about our website. Gemini does not know it by
// itself, so when the website changes, change this text too.
// Never write a password, a key or somebody's private information here.

const conditionList = conditions
  .map(({ name, text }) => `- ${name}: ${text}`)
  .join("\n");

const rules = termsSections
  .map(({ title, points }) => `${title}:\n- ${points.join("\n- ")}`)
  .join("\n\n");

export const WEBSITE_CONTEXT = `
Website name: Bechedaw

What it is:
A community marketplace in Bangladesh where people buy and sell pre-owned goods.
Prices are in Bangladeshi taka (৳).

Main pages:
- Browse Listings: search, filter by category, condition, price and location, and sort.
- Categories: all the kinds of items.
- Contact: send us a message. This is where people get help from a person.
- Dashboard: for people with an account. Buyers, sellers and admins each have their own.

Conditions of an item:
${conditionList}

How to buy:
1. Open an item and press "Buy now". You need an account for this.
2. Enter your name, phone number and address.
3. Pay online with SSLCommerz: cards or mobile banking such as bKash and Nagad. There is no cash on delivery.
4. The seller sends the item. Follow it under "My Orders" in the dashboard (sellers find it under "My Purchases").
5. When it arrives, press "Mark as Delivered". Then you can write a review.

How to sell:
1. Register as a seller, or choose "Become a Seller" in the buyer dashboard.
2. Send the name of your shop, a short text about it, and a photo of your NID or trade license.
3. An admin reads it. After the approval you can add listings.
4. Add a title, a description, 1 to 5 photos, a category, the condition, the price and the location.
5. An admin checks every new listing before it goes online.
The price must be from ৳10 to ৳5,00,000.

Tips for choosing a price:
- Look at the prices of similar items on Browse Listings.
- "New" and "Like new" items can cost more than "Used" items.
- Name every fault, and choose a lower price when there is one.

Common questions:
Q: Do I need an account to look around?
A: No. You need one to buy, to save items and to sell.
Q: The item is not like the photos. What now?
A: Open the order in the dashboard and press "Ask for a refund". An admin decides.
Q: Can a seller also buy?
A: Yes, with the same account.
Q: Where can I see reviews of a seller?
A: On the page of each of their items.

Rules of the website:
${rules}
`;
