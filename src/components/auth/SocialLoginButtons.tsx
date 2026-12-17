"use client";

import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
// import { Facebook, Github } from "lucide-react";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaGithub } from "react-icons/fa";
import { toast } from "sonner";

export default function SocialLoginButtons() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSocialLogin = async (
    provider: "google" | "facebook" | "github",
  ) => {
    try {
      setLoading(provider);

      const { error } = await signIn.social({
        provider,
        callbackURL: "/",
      });
      if (error) {
        toast.error(error.message || `Could not sign in with ${provider}.`);
        setLoading(null);
      }
    } catch (error) {
      console.error(`${provider} login failed:`, error);
      toast.error(error instanceof Error ? error.message : `Could not sign in with ${provider}.`);
      setLoading(null);
    }
  };

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full gap-3 border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#111827] dark:text-gray-200 dark:hover:bg-gray-700"
        disabled={loading !== null}
        onClick={() => handleSocialLogin("google")}
      >
        <FcGoogle />
        {loading === "google" ? "Connecting..." : "Continue with Google"}
      </Button>

      <Button
        type="button"
        variant="outline"
        className="h-11 w-full gap-3 border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#111827] dark:text-gray-200 dark:hover:bg-gray-700"
        disabled={loading !== null}
        onClick={() => handleSocialLogin("facebook")}
      >
        <FaFacebook className="h-5 w-5 text-[#1877F2]" />
        {loading === "facebook" ? "Connecting..." : "Continue with Facebook"}
      </Button>

      <Button
        type="button"
        variant="outline"
        className="h-11 w-full gap-3 border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#111827] dark:text-gray-200 dark:hover:bg-gray-700"
        disabled={loading !== null}
        onClick={() => handleSocialLogin("github")}
      >
        <FaGithub className="h-5 w-5 dark:text-white" />
        {loading === "github" ? "Connecting..." : "Continue with GitHub"}
      </Button>
    </div>
  );
}
