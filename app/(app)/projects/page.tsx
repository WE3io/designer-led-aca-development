import { ProjectList, ProjectForm, ProjectFilters } from "@/features/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ACA-TASK: Replace with actual user ID from session
// This is a placeholder - in production, get the user ID from getCurrentUser()
const PLACEHOLDER_USER_ID = "placeholder-user-id" as any;

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Projects</h1>
        <p className="text-muted-foreground">
          Manage your projects and track their progress
        </p>
      </div>

      <Tabs defaultValue="list" className="space-y-4">
        <TabsList>
          <TabsTrigger value="list">All Projects</TabsTrigger>
          <TabsTrigger value="create">Create New</TabsTrigger>
        </TabsList>
        <TabsContent value="list" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="md:col-span-1">
              <ProjectFilters onFilterChange={() => {}} />
            </div>
            <div className="md:col-span-3">
              <ProjectList ownerId={PLACEHOLDER_USER_ID} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="create">
          <Card>
            <CardHeader>
              <CardTitle>Create New Project</CardTitle>
            </CardHeader>
            <CardContent>
              <ProjectForm ownerId={PLACEHOLDER_USER_ID} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

