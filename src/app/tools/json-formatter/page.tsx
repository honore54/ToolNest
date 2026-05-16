import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("json-formatter");
export default function Page() { return <Client />; }
