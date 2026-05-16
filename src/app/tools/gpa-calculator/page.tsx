import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("gpa-calculator");
export default function Page() { return <Client />; }
