import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("ai-humanizer");
export default function Page() { return <Client />; }
