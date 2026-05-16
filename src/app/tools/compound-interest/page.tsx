import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("compound-interest");
export default function Page() { return <Client />; }
