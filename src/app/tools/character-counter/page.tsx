import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("character-counter");
export default function Page() { return <Client />; }
