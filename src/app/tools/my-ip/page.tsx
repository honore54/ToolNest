import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("my-ip");
export default function Page() { return <Client />; }
