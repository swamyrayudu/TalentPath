import React from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getUserDetailsById } from '@/actions/admin-user-details';
import { UserDetailsView } from '@/components/admin/user-details-view';
import { tryPrepRows } from '@/lib/db/prep-progress';
import { recentExamItems, summariseExams } from '@/lib/exam-progress';
import { NoAccessError } from '@/lib/private-accounts';
import { ArrowLeft, Lock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface UserSession {
  id?: string;
  name?: string;
  email?: string;
  image?: string;
  role?: string;
  emailVerified?: boolean | string | null;
}

export default async function UserDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const { id } = await params;

  // Check if user is logged in
  if (!session?.user) {
    redirect('/');
  }

  const role = (session.user as UserSession)?.role ?? 'user';
  if (String(role).toLowerCase() !== 'admin') {
    redirect('/');
  }

  let userDetails;
  try {
    userDetails = await getUserDetailsById(id);
  } catch (error) {
    const noAccess = error instanceof NoAccessError;
    return (
      <div className="container mx-auto p-8">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/admin/viewuser" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Users
            </Link>
          </Button>
        </div>
        <div className="text-center py-12">
          {noAccess && <Lock className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />}
          <h1 className={`text-2xl font-bold ${noAccess ? '' : 'text-destructive'}`}>
            {noAccess ? 'No access' : 'User Not Found'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {noAccess
              ? 'This account is private. Only its owner can see this page.'
              : error instanceof Error
                ? error.message
                : 'The requested user could not be found.'}
          </p>
        </div>
      </div>
    );
  }

  const prepRows = await tryPrepRows(id);
  const prep = prepRows && { exams: summariseExams(prepRows), recent: recentExamItems(prepRows) };

  return (
    <div className="container mx-auto p-8">
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link href="/admin/viewuser" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Users
          </Link>
        </Button>
      </div>
      
      <UserDetailsView data={userDetails} prep={prep} />
    </div>
  );
}
