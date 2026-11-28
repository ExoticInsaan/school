import { redirect } from "next/navigation";
import { getSessionProfile } from "@/lib/auth";

// After login everyone lands here and is sent to their own dashboard.
export default async function Portal() {
  const session = await getSessionProfile();
  if (!session) redirect("/login");
  redirect(`/${session.profile.role}`);
}
