import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("twitter-counter");
export default function Page() { return <Client />; }
