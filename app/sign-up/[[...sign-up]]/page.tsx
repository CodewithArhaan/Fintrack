import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { SignUp } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerk-appearance";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MdOutlineAccountBalanceWallet className="text-zinc-200 text-3xl" />
          <span className="font-bold text-zinc-100 text-2xl">Fintrack</span>
        </div>
        <p className="text-zinc-400 text-sm">Create your account to get started</p>
      </div>

      <SignUp
        routing="path"
        path="/sign-up"
        appearance={clerkAppearance}
        forceRedirectUrl="/"
        signInUrl="/sign-in"
      />
    </div>
  );
}
