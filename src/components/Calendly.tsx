import { CalendarCheck } from "lucide-react";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";

export const CALENDLY_URL = "https://calendly.com/cocreatorsph/30-minutes-meeting";

type BookingButtonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  label?: string;
};

export function BookingButton({
  variant = "default",
  size = "lg",
  className,
  label = "Book a Meeting",
}: BookingButtonProps) {
  return (
    <div className="inline-flex flex-col items-start gap-2">
      <Button asChild variant={variant} size={size} className={className}>
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          <CalendarCheck /> {label}
        </a>
      </Button>
    </div>
  );
}
