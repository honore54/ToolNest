import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("url-encoder");
export default function Page() { return <Client />; }
