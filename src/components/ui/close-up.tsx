import Image from "next/image";
import type { CloseUp as CloseUpArea, ImageAsset } from "@/types";

/** Every project screenshot has these dimensions. */
const source = { width: 1672, height: 941 };

/** Part of the real screenshot, enlarged. The file itself is not changed or cropped. */
export function CloseUp({ image, area }: { image: ImageAsset; area: CloseUpArea }) {
  const { x, y, width, height, caption } = area;
  return (
    // Growing by its own proportions gives neighbouring close-ups the same height.
    <figure className="min-w-0 basis-0" style={{ flexGrow: width / height }}>
      <div
        className="relative overflow-clip rounded-2xl bg-slate shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_40px_60px_-40px_#000]"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <div
          className="absolute"
          style={{
            width: `${(source.width / width) * 100}%`,
            height: `${(source.height / height) * 100}%`,
            left: `${(-x / width) * 100}%`,
            top: `${(-y / height) * 100}%`,
          }}
        >
          <Image src={image.src} alt="" fill quality={90} sizes="(min-width: 768px) 1700px, 200vw" className="object-cover" />
        </div>
      </div>
      <figcaption className="mt-4 text-[0.95rem] text-muted">{caption}</figcaption>
    </figure>
  );
}
