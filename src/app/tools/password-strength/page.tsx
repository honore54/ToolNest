import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("password-strength");
export default function Page() { return <Client />; }
