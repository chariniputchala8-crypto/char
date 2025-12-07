
'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const placements = [
  { student: "Olivia Martin", company: "Innovate Inc.", role: "Software Engineer", status: "Placed", branch: "CSE" },
  { student: "Jackson Lee", company: "DataDriven Co.", role: "Data Analyst", status: "Placed", branch: "ECE" },
  { student: "Isabella Nguyen", company: "QuantumLeap", role: "AI/ML Intern", status: "Interviewing", branch: "IT" },
  { student: "William Kim", company: "NextGen", role: "Frontend Developer", status: "Applied", branch: "CSE" },
  { student: "Sophia Davis", company: "Innovate Inc.", role: "Backend Developer", status: "Applied", branch: "CSE" },
  { student: "Liam Garcia", company: "CloudSphere", role: "Cloud Engineer", status: "Interviewing", branch: "IT" },
];

type Status = "Placed" | "Interviewing" | "Applied";

const getBadgeVariant = (status: Status): 'default' | 'secondary' | 'outline' => {
    switch (status) {
        case 'Placed':
            return 'default';
        case 'Interviewing':
            return 'secondary';
        case 'Applied':
            return 'outline';
        default:
            return 'outline';
    }
}


export default function AdminPlacementsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Placements</CardTitle>
        <CardDescription>Oversee and manage student placement opportunities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {placements.map((p) => (
              <TableRow key={p.student}>
                <TableCell className="font-medium">{p.student}</TableCell>
                <TableCell>{p.company}</TableCell>
                <TableCell>{p.role}</TableCell>
                <TableCell>{p.branch}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(p.status as Status)}>
                    {p.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
