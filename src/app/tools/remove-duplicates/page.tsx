import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("remove-duplicates");
export default function Page() { return <Client />; }
