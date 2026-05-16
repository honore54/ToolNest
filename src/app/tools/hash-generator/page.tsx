import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("hash-generator");
export default function Page() { return <Client />; }
