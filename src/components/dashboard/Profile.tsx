import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Profile = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Profile page content goes here.</p>
          {/* Add profile form or display logic here */}
        </CardContent>
      </Card>
    </div>
  );
};