import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { SignIn } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MdOutlineAccountBalanceWallet className="text-zinc-200 text-3xl" />
          <span className="font-bold text-zinc-100 text-2xl">Fintrack</span>
        </div>
        <p className="text-zinc-400 text-sm">
          Sign in to manage your personal finances
        </p>
      </div>

      <SignIn
        appearance={clerkAppearance}
        forceRedirectUrl="/"
        signUpUrl="/sign-up"
      />
    </div>
  );
}
