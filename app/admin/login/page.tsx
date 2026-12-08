import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getSession } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  if (getSession()) redirect("/admin");
  return <LoginForm />;
}
