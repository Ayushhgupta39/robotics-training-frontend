import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BASE_URL } from "@/lib/utils";

type JobStatus = "pending" | "training" | "completed" | "failed";

interface Job {
  id: string;
  name: string;
  status: JobStatus;
  created_at: string;
  modal_call_id?: string;
  user_id: string;
}

export default function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPolling, setIsPolling] = useState(true);
  const { getToken, userId } = useAuth();

  // Fetch jobs from FastAPI backend
  const fetchJobs = async () => {
    try {
      setLoading(true);

      const token = await getToken();
      if (!token) {
        throw new Error("Failed to get authentication token");
      }

      const response = await fetch(`${BASE_URL}/api/jobs/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch jobs");
      }

      const data = await response.json();
      setJobs(data || []);
      setError(null);
    } catch (err: any) {
      console.error("Error fetching jobs:", err);
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs without loading state (for polling)
  const fetchJobsQuietly = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const response = await fetch(`${BASE_URL}/api/jobs/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) return;

      const data = await response.json();
      setJobs(data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  // Set up polling and initial fetch
  useEffect(() => {
    if (userId) {
      // Initial fetch
      fetchJobs();

      // Set up polling interval
      let pollInterval: NodeJS.Timeout;

      if (isPolling) {
        pollInterval = setInterval(() => {
          fetchJobsQuietly();
        }, 7000); // Poll every 7 seconds
      }

      // Cleanup function
      return () => {
        if (pollInterval) {
          clearInterval(pollInterval);
        }
      };
    }
  }, [isPolling, userId]);

  // Toggle polling on/off
  const togglePolling = () => {
    setIsPolling(!isPolling);
  };

  // Get badge variant based on status
  const getStatusBadge = (status: JobStatus) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200">
            Pending
          </Badge>
        );
      case "training":
        return (
          <Badge className="bg-blue-50 text-blue-700 border-blue-200">
            Training
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-green-50 text-green-700 border-green-200">
            Completed
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-50 text-red-700 border-red-200">
            Failed
          </Badge>
        );
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  // Get job statistics
  const getStats = () => {
    const pending = jobs.filter((job) => job.status === "pending").length;
    const training = jobs.filter((job) => job.status === "training").length;
    const completed = jobs.filter((job) => job.status === "completed").length;
    const failed = jobs.filter((job) => job.status === "failed").length;

    return { pending, training, completed, failed, total: jobs.length };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Training Jobs Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor and manage your robotics policy network training jobs
          </p>
          {/* Polling status indicator */}
          <div className="flex items-center gap-2 mt-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isPolling ? "bg-green-500 animate-pulse" : "bg-gray-400"
              }`}
            ></div>
            <span className="text-sm text-gray-500">
              {isPolling ? "Auto-refreshing every 7s" : "Auto-refresh paused"}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={togglePolling} variant="outline">
            {isPolling ? "Pause Updates" : "Resume Updates"}
          </Button>
          <Link href="/submit">
            <Button>Create New Job</Button>
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Jobs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">
              Pending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.pending}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-600">
              Training
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {stats.training}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats.completed}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">
              Failed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {stats.failed}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Error Message */}
      {error && (
        <Card className="mb-6 border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <p className="text-red-700">{error}</p>
            <Button onClick={fetchJobs} className="mt-2">
              Retry
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Jobs Table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Your Jobs</CardTitle>
            <Button onClick={fetchJobs} disabled={loading}>
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No training jobs found</p>
              <Link href="/submit">
                <Button>Create Your First Job</Button>
              </Link>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-b">
                  <TableHead className="font-semibold text-gray-900 bg-gray-50">
                    Job Name
                  </TableHead>
                  <TableHead className="font-semibold text-gray-900 bg-gray-50">
                    Status
                  </TableHead>
                  <TableHead className="font-semibold text-gray-900 bg-gray-50">
                    Created
                  </TableHead>
                  <TableHead className="font-semibold text-gray-900 bg-gray-50">
                    Modal ID
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.name}</TableCell>
                    <TableCell>{getStatusBadge(job.status)}</TableCell>
                    <TableCell className="text-gray-500">
                      {formatDate(job.created_at)}
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {job.modal_call_id || "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
