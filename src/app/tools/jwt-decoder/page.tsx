import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("jwt-decoder");
export default function Page() { return <Client />; }
