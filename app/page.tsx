import { redirect } from "next/navigation";

export default function Home() {
  // برای حالا همه به login میرن
  redirect("/login");
}
