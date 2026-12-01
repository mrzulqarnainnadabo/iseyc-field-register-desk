import { redirect } from "next/navigation";

export const metadata = { title: "The Reflection Room", robots: { index: false, follow: false } };

export default function FeedbackPage() {
  redirect("/#reflect");
}
