import PageHeader from '@/components/page-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader title="User Profile" />
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex">
            <Avatar className="size-24 border-4 border-background shadow-md">
              <AvatarImage src="https://picsum.photos/seed/1/128/128" data-ai-hint="woman portrait" />
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
          </div>
          <CardTitle className="text-2xl">Dr. Anjali Sharma</CardTitle>
          <p className="text-muted-foreground">General Physician, Ayush Practitioner</p>
        </CardHeader>
        <CardContent>
          <Separator className="my-4" />
          <div className="space-y-4">
            <div className="flex">
              <span className="w-1/3 font-medium text-muted-foreground">
                Email
              </span>
              <span className="w-2/3">anjali.sharma@example.com</span>
            </div>
            <div className="flex">
              <span className="w-1/3 font-medium text-muted-foreground">
                ABHA ID
              </span>
              <span className="w-2/3 font-code">12-3456-7890-1234</span>
            </div>
            <div className="flex">
              <span className="w-1/3 font-medium text-muted-foreground">
                Clinic
              </span>
              <span className="w-2/3">Aarogya Wellness Clinic</span>
            </div>
            <div className="flex">
              <span className="w-1/3 font-medium text-muted-foreground">
                Role
              </span>
              <span className="w-2/3">Clinician</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
