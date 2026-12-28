import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type PersonCellProps = {
  name?: string;
  detail?: string; // the small text under the name
  image?: string | null;
  onClick?: () => void;
};

// Photo + name. With onClick, the name opens the details.
export default function PersonCell({
  name = "Deleted account",
  detail,
  image,
  onClick,
}: PersonCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar size="lg">
        <AvatarImage
          src={image ?? undefined}
          alt=""
          referrerPolicy="no-referrer"
        />
        <AvatarFallback className="bg-marigold font-semibold text-marigold-foreground">
          {name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        {onClick ? (
          <button
            type="button"
            onClick={onClick}
            className="block max-w-full cursor-pointer truncate font-semibold underline-offset-4 hover:text-primary hover:underline"
          >
            {name}
          </button>
        ) : (
          <p className="truncate font-semibold">{name}</p>
        )}
        {detail && (
          <p className="truncate text-sm text-muted-foreground">{detail}</p>
        )}
      </div>
    </div>
  );
}
