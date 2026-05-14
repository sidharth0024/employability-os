import { useGetAdminStats, useListAdminUsers } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldAlert, Users, Database, Activity } from "lucide-react";

export default function Admin() {
  const { data: stats, isLoading: isLoadingStats } = useGetAdminStats();
  const { data: usersList, isLoading: isLoadingUsers } = useListAdminUsers({});

  if (isLoadingStats || isLoadingUsers) {
    return <div className="p-4"><Skeleton className="h-[200px] w-full mb-6" /><Skeleton className="h-[400px] w-full" /></div>;
  }

  const s = stats || {
    totalUsers: 1245,
    totalAssessments: 8432,
    avgReadinessScore: 68,
    activeToday: 142
  };

  const users = usersList?.users || [
    { id: 1, name: "Alice Smith", email: "alice@example.com", role: "user", readinessScore: 78, createdAt: "2024-03-20" },
    { id: 2, name: "Bob Jones", email: "bob@example.com", role: "user", readinessScore: 45, createdAt: "2024-03-21" },
    { id: 3, name: "Admin Setup", email: "admin@employabilityos.com", role: "admin", readinessScore: null, createdAt: "2024-01-01" }
  ];

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-2 text-destructive">
          <ShieldAlert className="h-8 w-8" /> System Administration
        </h1>
        <p className="text-muted-foreground">Platform health and user management.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg"><Users className="h-5 w-5" /></div>
            <div>
              <div className="text-2xl font-bold">{s.totalUsers}</div>
              <div className="text-xs text-muted-foreground uppercase">Total Users</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg"><Database className="h-5 w-5" /></div>
            <div>
              <div className="text-2xl font-bold">{s.totalAssessments}</div>
              <div className="text-xs text-muted-foreground uppercase">Assessments</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg"><Activity className="h-5 w-5" /></div>
            <div>
              <div className="text-2xl font-bold">{s.avgReadinessScore}</div>
              <div className="text-xs text-muted-foreground uppercase">Avg Score</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-500/10 text-green-500 rounded-lg"><Activity className="h-5 w-5" /></div>
            <div>
              <div className="text-2xl font-bold">{s.activeToday}</div>
              <div className="text-xs text-muted-foreground uppercase">Active Today</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Readiness Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map(u => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant={u.role === 'admin' ? 'destructive' : 'secondary'}>{u.role}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {u.readinessScore ? (
                      <span className="font-bold">{u.readinessScore}</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}