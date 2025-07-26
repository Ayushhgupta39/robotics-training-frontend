import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ClerkProvider,
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <ClerkProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/">
                  <h1 className="text-xl font-semibold text-gray-900 cursor-pointer">
                    Robotics Training Jobs
                  </h1>
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                <SignedOut>
                  {/* Show different buttons based on current page */}
                  {router.pathname === "/" && (
                    <>
                      <Link href="/sign-up">
                        <Button variant="outline">Sign Up</Button>
                      </Link>
                      <Link href="/sign-in">
                        <Button>Sign In</Button>
                      </Link>
                    </>
                  )}
                  {router.pathname !== "/" && (
                    <SignInButton mode="modal">
                      <Button>Sign In</Button>
                    </SignInButton>
                  )}
                </SignedOut>
                <SignedIn>
                  <UserButton
                    afterSignOutUrl="/"
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8",
                      },
                    }}
                  />
                </SignedIn>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Component {...pageProps} />
        </main>
      </div>
    </ClerkProvider>
  );
}
