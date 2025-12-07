
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check, Edit3, Link as LinkIcon, Loader2 } from 'lucide-react';
import { LinkedInIcon } from '@/components/icons/linkedin';
import { toast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';

export default function ProfilePage() {
  const { user } = useUser();
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');
  const [isEditing, setIsEditing] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  
  const displayName = user?.displayName || (user?.email ? user.email.split('@')[0] : 'Student');
  const email = user?.email || 'student@collegecentral.edu';


  const handleConnectLinkedIn = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      toast({
        title: "LinkedIn Account Connected!",
        description: "Your profile has been successfully linked.",
      });
    }, 1500);
  };

  const handleToggleEdit = () => {
    if (isEditing) {
        // Here you would typically save the data
        toast({
            title: "Profile Updated",
            description: "Your changes have been saved.",
        });
    }
    setIsEditing(!isEditing);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Your Profile</h1>
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-20 w-20 border-2 border-primary">
            <AvatarImage src={userAvatar?.imageUrl} alt="User Avatar" data-ai-hint={userAvatar?.imageHint} />
            <AvatarFallback>{displayName.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">{displayName}</CardTitle>
            <CardDescription>{email}</CardDescription>
          </div>
          <Button variant="outline" size="icon" className="ml-auto" onClick={handleToggleEdit}>
            {isEditing ? <Check className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
          </Button>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={displayName} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue={email} disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch">Branch</Label>
                <Input id="branch" defaultValue="Computer Science & Engineering" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cgpa">CGPA</Label>
                <Input id="cgpa" defaultValue="8.2 / 10" disabled />
              </div>
            </div>
            {isEditing && (
              <div className="flex justify-end">
                <Button type="button" onClick={handleToggleEdit}>Save Changes</Button>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account Integrations</CardTitle>
          <CardDescription>Connect your external accounts to streamline your placement activities.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className='flex items-center justify-between p-4 border rounded-lg'>
                <div className='flex items-center gap-4'>
                    <LinkedInIcon className="h-8 w-8 text-[#0A66C2]" />
                    <div>
                        <h3 className='font-semibold'>LinkedIn</h3>
                        <p className='text-sm text-muted-foreground'>
                            {isConnected ? "Your profile is linked." : "Link your professional profile."}
                        </p>
                    </div>
                </div>

                {isConnected ? (
                    <div className='flex items-center gap-2 text-green-600'>
                        <Check className="h-5 w-5" />
                        <span className='font-medium text-sm'>Connected</span>
                    </div>
                ) : (
                    <Button onClick={handleConnectLinkedIn} disabled={isConnecting}>
                        {isConnecting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Connecting...
                            </>
                        ) : (
                             <>
                                <LinkIcon className="mr-2 h-4 w-4" /> Connect
                            </>
                        )}
                    </Button>
                )}
                
            </div>
        </CardContent>
        <CardFooter>
            <p className='text-xs text-muted-foreground'>More integrations coming soon.</p>
        </CardFooter>
      </Card>
    </div>
  );
}
