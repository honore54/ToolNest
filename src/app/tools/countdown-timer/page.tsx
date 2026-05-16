import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("countdown-timer");
export default function Page() { return <Client />; }
