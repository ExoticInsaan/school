// Parents sign in with the child's admission number. Supabase Auth needs an email,
// so the admission number is turned into a fixed internal address.
export function admissionToEmail(admissionNo: string) {
  const slug = admissionNo.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${slug}@parents.example.com`;
}
