import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <div className="flex items-center justify-center">
      <Link href="/" aria-label="Togetherly home" className="group flex shrink-0 items-center gap-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#228B45]">
        <Image
          src="/images/logo/togetherlyLoge.png"
          alt="Togetherly Logo"
          width={200}
          height={80}
          priority
          className="h-9 w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none sm:h-10"
        />

        <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
          <span className="text-gray-900 dark:text-gray-50">Together</span>
          <span className="text-[#228B45]">ly.</span>
        </span>
      </Link>
    </div>
  );
};

export default Logo;
