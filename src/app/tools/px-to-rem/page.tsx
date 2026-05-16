import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("px-to-rem");
export default function Page() { return <Client />; }
