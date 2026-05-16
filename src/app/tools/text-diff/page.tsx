import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("text-diff");
export default function Page() { return <Client />; }
