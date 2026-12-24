import Image from "next/image";
import { LOGO_SRC } from "@/lib/site";

export function HeroTerminal() {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-rule bg-panel">
      <p className="border-b-2 border-rule px-4 py-2 font-mono text-sm text-mist">
        bhidu@backend: ~
      </p>
      <div className="px-4 pt-3 sm:px-5 sm:pt-4">
        <div className="font-mono text-sm leading-relaxed sm:text-base">
          <p>
            <span className="text-accent">$</span> curl api/orders
          </p>
          <p className="text-mist">200 OK in 3.04s</p>
        </div>
        <div className="mt-3 flex items-end justify-between gap-5 sm:mt-4 sm:max-lg:justify-start sm:max-lg:gap-8">
          <p className="relative mb-6 max-w-60 self-start rounded-lg border-2 border-accent bg-page px-4 pt-3 pb-2 text-lg leading-snug font-semibold after:absolute after:top-1/2 after:-right-[9px] after:size-4 after:-translate-y-1/2 after:rotate-45 after:border-t-2 after:border-r-2 after:border-accent after:bg-page sm:text-xl">
            3 seconds? Check the index first, bhidu.
          </p>
          <Image
            src={LOGO_SRC}
            alt="Bhidu, the software.bhidu character"
            width={288}
            height={288}
            loading="eager"
            className="mb-5 h-28 w-auto shrink-0 object-contain sm:h-56 lg:h-64"
          />
        </div>
      </div>
    </div>
  );
}
