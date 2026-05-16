import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("markdown-preview");
export default function Page() { return <Client />; }
