
'use client';

import { useState, useMemo } from 'react';
import { useCollection } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { collection, addDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Loader2, PlusCircle, Building2, LinkIcon } from 'lucide-react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from '@/hooks/use-toast';

const companySchema = z.object({
  name: z.string().min(1, 'Company name is required.'),
  industry: z.string().min(1, 'Industry is required.'),
  website: z.string().url('Please enter a valid URL.'),
  description: z.string().optional(),
});

type CompanyFormData = z.infer<typeof companySchema>;

type Company = CompanyFormData & {
  id: string;
};

export default function AdminCompaniesPage() {
  const firestore = useFirestore();
  const [open, setOpen] = useState(false);
  
  const companiesQuery = useMemo(() => {
    if (!firestore) return null;
    return collection(firestore, 'companies');
  }, [firestore]);

  const { data: companies, loading } = useCollection<Company>(companiesQuery);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
  });

  const onSubmit: SubmitHandler<CompanyFormData> = async (data) => {
    if (!firestore) {
      toast({ variant: 'destructive', title: 'Error', description: 'Database not available.' });
      return;
    }
    try {
      await addDoc(collection(firestore, 'companies'), data);
      toast({ title: 'Company Added', description: `${data.name} has been successfully added.` });
      reset();
      setOpen(false);
    } catch (error) {
      console.error('Error adding company:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to add company.' });
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Manage Companies</CardTitle>
          <CardDescription>Add, view, and manage companies offering internships and placements.</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Company</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Company</DialogTitle>
              <DialogDescription>Enter the details for the new partner company.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="name">Company Name</Label>
                <Input id="name" {...register('name')} />
                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="industry">Industry</Label>
                <Input id="industry" placeholder="e.g., Technology, Finance" {...register('industry')} />
                {errors.industry && <p className="text-sm text-destructive mt-1">{errors.industry.message}</p>}
              </div>
               <div>
                <Label htmlFor="website">Website</Label>
                <Input id="website" placeholder="https://example.com" {...register('website')} />
                {errors.website && <p className="text-sm text-destructive mt-1">{errors.website.message}</p>}
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="A short summary of the company..." {...register('description')} />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Add Company
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center p-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Loading companies...</p>
          </div>
        ) : companies && companies.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((company) => (
                <TableRow key={company.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                        <a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2">
                            {company.name}
                            <LinkIcon className="h-3 w-3 text-muted-foreground" />
                        </a>
                    </div>
                  </TableCell>
                  <TableCell>{company.industry}</TableCell>
                  <TableCell className="text-muted-foreground">{company.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-10">
            <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Companies Found</h3>
            <p className="mt-2 text-sm text-muted-foreground">Get started by adding the first partner company.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
