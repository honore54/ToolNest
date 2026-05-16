import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("grammar-checker");
export default function Page() { return <Client />; }
