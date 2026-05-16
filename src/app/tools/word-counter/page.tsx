import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("word-counter");
export default function Page() { return <Client />; }
