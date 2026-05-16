import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("uuid-generator");
export default function Page() { return <Client />; }
