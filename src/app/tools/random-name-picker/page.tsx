import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("random-name-picker");
export default function Page() { return <Client />; }
