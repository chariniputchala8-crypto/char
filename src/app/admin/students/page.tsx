
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const students = [
  { name: "Alex Johnson", email: "alex.j@example.com", branch: "CSE", cgpa: "8.2", attendance: "88%", avatar: "https://picsum.photos/seed/5/100/100" },
  { name: "Maria Garcia", email: "maria.g@example.com", branch: "ECE", cgpa: "8.9", attendance: "95%", avatar: "https://picsum.photos/seed/6/100/100" },
  { name: "David Smith", email: "david.s@example.com", branch: "IT", cgpa: "7.5", attendance: "82%", avatar: "https://picsum.photos/seed/7/100/100" },
  { name: "Emily White", email: "emily.w@example.com", branch: "CSE", cgpa: "9.1", attendance: "96%", avatar: "https://picsum.photos/seed/8/100/100" },
  { name: "James Brown", email: "james.b@example.com", branch: "MECH", cgpa: "7.8", attendance: "90%", avatar: "https://picsum.photos/seed/9/100/100" },
];


export default function AdminStudentsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Students</CardTitle>
        <CardDescription>View and manage student information.</CardDescription>
         <div className="relative pt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                placeholder="Search by name, email, or branch..."
                className="pl-10"
            />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>CGPA</TableHead>
              <TableHead>Attendance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.email}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={student.avatar} alt={student.name} data-ai-hint="person face"/>
                      <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{student.name}</div>
                      <div className="text-sm text-muted-foreground">{student.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{student.branch}</TableCell>
                <TableCell>{student.cgpa}</TableCell>
                <TableCell>{student.attendance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
