import { buttonVariants } from "@/components/ui/button";
import Logo from "@/components/ui/logo";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center">
      <Link
        href={"/"}
        className={buttonVariants({
          variant: "ghost",
          className: "absolute top-4 left-4",
        })}
      >
        <ArrowLeft className="size-4" /> Back
      </Link>
      <Logo />
      <div className="flex w-full max-w-sm flex-col gap-6">{children}</div>
    </div>
  );
}
