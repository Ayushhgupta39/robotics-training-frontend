import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Robotics Training Job Manager
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Submit, monitor, and manage your robotics policy network training jobs
          with ease
        </p>
        <div className="space-x-4">
          <Link href="/submit">
            <Button size="lg">Submit New Job</Button>
          </Link>
          <Link href="/dashboard">
            <Button  size="lg">
              View Dashboard
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Submit Jobs</CardTitle>
            <CardDescription>
              Create new training jobs for your robotics policy networks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Configure your training parameters and submit jobs to our
              serverless training infrastructure.
            </p>
            <Link href="/submit">
              <Button>Get Started</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monitor Progress</CardTitle>
            <CardDescription>
              Track the status of your training jobs in real-time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              View job statuses, training logs, and results from your
              centralized dashboard.
            </p>
            <Link href="/dashboard">
              <Button>View Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
