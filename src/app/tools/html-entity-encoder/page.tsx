import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("html-entity-encoder");
export default function Page() { return <Client />; }
