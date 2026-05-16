import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("yt-thumbnail");
export default function Page() { return <Client />; }
