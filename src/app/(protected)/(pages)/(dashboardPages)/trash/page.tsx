import { getDeletedProjects } from "@/actions/project";
import DeleteAllButton from "./_components/delete-all-buttont";
import Projects from "@/components/global/projects";

export default async function TrashPage() {
  const deletedProjects = await getDeletedProjects();

  return (
    <div className="flex flex-col gap-6 relative">
      <div className="flex justify-between items-center">
        <div className="flex flex-col items-start">
          <h1 className="text-2xl font-semibold dark:text-primary backdrop-blur-lg">
            Trash
          </h1>
          <p className="text-base font-normal dark:text-secondary">
            All yout delete presentation
          </p>
        </div>
        <DeleteAllButton projects={deletedProjects.data} />
      </div>
      {deletedProjects.data.length > 0 ? (
        <Projects projects={deletedProjects.data} />
      ) : (
        ""
      )}
    </div>
  );
}
