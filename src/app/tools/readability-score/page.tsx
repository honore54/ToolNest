import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("readability-score");
export default function Page() { return <Client />; }
