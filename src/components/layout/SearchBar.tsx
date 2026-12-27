import Form from "next/form";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Searching for "iphone" opens /listings?search=iphone
export default function SearchBar() {
  return (
    <Form action="/listings" className="relative w-full">
      <Input
        type="search"
        name="search"
        required
        aria-label="Search products"
        placeholder="Search phones, bikes, furniture"
        className="h-11 bg-background pr-12 pl-4 md:text-base"
      />
      <Button
        type="submit"
        size="icon-lg"
        aria-label="Search"
        className="absolute top-1 right-1"
      >
        <Search />
      </Button>
    </Form>
  );
}
