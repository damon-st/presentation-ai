import { FileUploaderRegular } from "@uploadcare/react-uploader/next";
import "@uploadcare/react-uploader/core.css";
type Props = {
  contentId: string;
  onContentChange: (
    contentId: string,
    newContent: string | string[] | string[][]
  ) => void;
};

export default function UploadImage({ contentId, onContentChange }: Props) {
  const handleChangeEvent = (e: {
    [key: string]: any;
    externalUrl: string | null;
    cdnUrl: string | null;
  }) => {
    console.log(e);
    onContentChange(contentId, e.cdnUrl ?? "");
  };
  return (
    <div>
      <FileUploaderRegular
        sourceList="local, url, dropbox"
        classNameUploader="uc-light"
        pubkey={process.env.NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY || ""}
        multiple={false}
        onFileUploadSuccess={handleChangeEvent}
        maxLocalFileSizeBytes={10000000}
      />
    </div>
  );
}
