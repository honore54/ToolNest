import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("hex-to-rgb");
export default function Page() { return <Client />; }
