import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("stopwatch");
export default function Page() { return <Client />; }
