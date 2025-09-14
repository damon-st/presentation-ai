import Image from "next/image";
import UploadImage from "./upload-image/upload-image";
import { FilesIcon } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  isPreview?: boolean;
  contentId: string;
  onContentChange: (
    contentId: string,
    newConent: string | string[] | string[][]
  ) => void;
  isEditable?: boolean;
};

export default function CustomImage({
  alt,
  contentId,
  onContentChange,
  src,
  className,
  isEditable = true,
  isPreview = false,
}: Props) {
  return (
    <div className="relative group size-full rounded-lg">
      {src.length ? (
        <Image
          src={src}
          alt={alt}
          width={isPreview ? 48 : 800}
          height={isPreview ? 48 : 800}
          className={`object-cover size-full rounded-lg ${className}`}
        />
      ) : (
        <div
          className={`object-cover flex items-center justify-center size-full rounded-lg ${className}`}
          style={{
            width: isPreview ? 48 : 200,
            height: isPreview ? 48 : 200,
          }}
        >
          <FilesIcon />
        </div>
      )}
      {!isPreview && isEditable && (
        <div className="absolute top-0 left-0 hidden group-hover:block">
          <UploadImage
            contentId={contentId}
            onContentChange={onContentChange}
          />
        </div>
      )}
    </div>
  );
}
