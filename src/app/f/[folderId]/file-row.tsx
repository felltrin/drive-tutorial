import { Folder as FolderIcon, FileIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { Button } from "~/components/ui/button";
import { deleteFile, deleteFolder } from "~/server/actions";
import { folders_table, type files_table } from "~/server/db/schema";

export const FileRow = (props: {
  file: typeof files_table.$inferSelect;
  index: number;
  filesLength: number;
}) => {
  const { file, index, filesLength } = props;

  return (
    <>
      {index == filesLength - 1 ? (
        <li
          key={file.id}
          className="hover:bg-gray-750 border-gray-700 px-6 py-4"
        >
          <div className="grid grid-cols-12 items-center gap-4">
            <div className="col-span-6 flex items-center">
              <a
                href={file.url}
                className="flex items-center text-gray-100 hover:text-blue-400"
              >
                <FileIcon className="mr-3" size={20} />
                {file.name}
              </a>
            </div>
            <div className="col-span-2 text-gray-400">{"file"}</div>
            <div className="col-span-3 text-gray-400">{file.size}</div>
            <div className="col-span-1 text-gray-400">
              <Button
                variant="ghost"
                onClick={() => deleteFile(file.id)}
                aria-label="Delete button"
              >
                <Trash2Icon size={20} />
              </Button>
            </div>
          </div>
        </li>
      ) : (
        <li
          key={file.id}
          className="hover:bg-gray-750 border-b border-gray-700 px-6 py-4"
        >
          <div className="grid grid-cols-12 items-center gap-4">
            <div className="col-span-6 flex items-center">
              <a
                href={file.url}
                className="flex items-center text-gray-100 hover:text-blue-400"
              >
                <FileIcon className="mr-3" size={20} />
                {file.name}
              </a>
            </div>
            <div className="col-span-2 text-gray-400">{"file"}</div>
            <div className="col-span-3 text-gray-400">{file.size}</div>
            <div className="col-span-1 text-gray-400">
              <Button
                variant="ghost"
                onClick={() => deleteFile(file.id)}
                aria-label="Delete button"
              >
                <Trash2Icon size={20} />
              </Button>
            </div>
          </div>
        </li>
      )}
    </>
  );
};

export const FolderRow = (props: {
  folder: typeof folders_table.$inferSelect;
  index: number;
  foldersLength: number;
}) => {
  const { folder, index, foldersLength } = props;

  return (
    <>
      {index == foldersLength - 1 ? (
        <li
          key={folder.id}
          className="hover:bg-gray-750 border-gray-700 px-6 py-4"
        >
          <div className="grid grid-cols-12 items-center gap-4">
            <div className="col-span-6 flex items-center">
              <Link
                className="flex items-center text-gray-100 hover:text-blue-400"
                href={`/f/${folder.id}`}
              >
                <FolderIcon className="mr-3" size={20} />
                {folder.name}
              </Link>
            </div>
            <div className="col-span-2 text-gray-400"></div>
            <div className="col-span-3 text-gray-400"></div>
            <div className="col-span-1 text-gray-400">
              <Button
                variant="ghost"
                onClick={() => deleteFolder(folder.id)}
                aria-label="Delete button"
              >
                <Trash2Icon size={20} />
              </Button>
            </div>
          </div>
        </li>
      ) : (
        <li
          key={folder.id}
          className="hover:bg-gray-750 border-b border-gray-700 px-6 py-4"
        >
          <div className="grid grid-cols-12 items-center gap-4">
            <div className="col-span-6 flex items-center">
              <Link
                className="flex items-center text-gray-100 hover:text-blue-400"
                href={`/f/${folder.id}`}
              >
                <FolderIcon className="mr-3" size={20} />
                {folder.name}
              </Link>
            </div>
            <div className="col-span-2 text-gray-400"></div>
            <div className="col-span-3 text-gray-400"></div>
            <div className="col-span-1 text-gray-400">
              <Button
                variant="ghost"
                onClick={() => deleteFolder(folder.id)}
                aria-label="Delete button"
              >
                <Trash2Icon size={20} />
              </Button>
            </div>
          </div>
        </li>
      )}
    </>
  );
};
