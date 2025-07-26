import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

export default function SubmitJob() {
  const [jobName, setJobName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { getToken, userId } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!jobName.trim()) {
      toast.error("Please enter a job name");
      return;
    }

    if (!userId) {
      toast.error("User not authenticated");
      return;
    }

    setIsSubmitting(true);

    try {
      // Get the Clerk JWT token
      const token = await getToken();

      if (!token) {
        throw new Error("Failed to get authentication token");
      }

      // Call FastAPI backend with the token
      const response = await fetch(
        "http://localhost:8000/api/jobs/submit-job",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: jobName.trim(),
            model_type: "default",
            dataset_path: null,
            hyperparameters: {},
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to submit job");
      }

      const createdJob = await response.json();
      console.log("Job created:", createdJob);
      toast.success("Job submitted successfully!");

      // Reset form and redirect to dashboard
      setJobName("");
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Error submitting job:", error);
      toast.error(`Failed to submit job: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Submit Training Job
        </h1>
        <p className="text-gray-600">
          Create a new robotics policy network training job
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Details</CardTitle>
          <CardDescription>
            Enter the details for your training job. More configuration options
            will be added later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="jobName">Job Name</Label>
              <Input
                id="jobName"
                type="text"
                placeholder="e.g., Policy Network Training - Run 1"
                value={jobName}
                onChange={(e) => setJobName(e.target.value)}
                disabled={isSubmitting}
                className="w-full"
              />
              <p className="text-sm text-gray-500">
                Choose a descriptive name to identify your training job
              </p>
            </div>

            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                onClick={() => router.push("/dashboard")}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || !jobName.trim()}>
                {isSubmitting ? "Submitting..." : "Submit Job"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Preview of what will be added later */}
      <Card className="mt-8 bg-gray-50 border-dashed">
        <CardHeader>
          <CardTitle className="text-gray-500">Coming Soon</CardTitle>
          <CardDescription>
            Additional configuration options will be added:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="text-sm text-gray-500 space-y-1">
            <li>• Model type selection</li>
            <li>• Dataset configuration</li>
            <li>• Hyperparameter settings</li>
            <li>• Training duration options</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
