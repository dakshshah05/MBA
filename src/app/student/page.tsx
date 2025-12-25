import { getStudentProfile } from "@/actions/student-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DownloadAdmissionLetter } from "@/components/documents/download-button"

export default async function StudentDashboard() {
  const profile = await getStudentProfile()

  if (!profile) {
      return <div>Access Denied or Profile Pending.</div>
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Welcome {profile.user?.name}!</CardTitle>
                <CardDescription>Your Admission Status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                    <span className="font-semibold">Status:</span>
                    <Badge variant="default">{profile.admissionStatus}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <span className="block text-sm text-muted-foreground">Branch</span>
                        <span className="font-medium">{profile.branch}</span>
                    </div>
                     <div>
                        <span className="block text-sm text-muted-foreground">Student ID</span>
                        <span className="font-medium">{profile.id}</span>
                    </div>
                </div>
                
                {profile.admissionStatus === 'ADMITTED' && (
                    <div className="pt-4">
                         <DownloadAdmissionLetter 
                            studentName={profile.user?.name || 'Student'} 
                            branch={profile.branch || 'General'}
                            date={new Date().toLocaleDateString()}
                            studentId={profile.id}
                        />
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  )
}
