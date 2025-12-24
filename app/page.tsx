import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Book, CheckCircle, Clock, FileText } from "lucide-react"

export default function DashboardPage() {
  // Mock Data
  const stats = [
    {
      title: "Total Pramanas",
      value: "1,248",
      description: "Archived Documents",
      icon: Book,
      color: "text-blue-600"
    },
    {
      title: "Processing",
      value: "12",
      description: "Currently in Queue",
      icon: Clock,
      color: "text-amber-500"
    },
    {
      title: "Completed",
      value: "1,230",
      description: "Successfully Indexed",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      title: "Storage Used",
      value: "4.2 GB",
      description: "MinIO Storage",
      icon: FileText,
      color: "text-purple-600"
    }
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Overview of the PramanaAI digital archive system.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest document processing events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center text-muted-foreground border-dashed border-2 rounded-md">
              Activity Chart Placeholder
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Pinned Pramanas</CardTitle>
            <CardDescription>
              Quick access to important circulars.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-primary mr-2" />
                  <div className="flex-1 text-sm font-medium">Examination Circular Oct 2024</div>
                  <div className="text-xs text-muted-foreground">2h ago</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
