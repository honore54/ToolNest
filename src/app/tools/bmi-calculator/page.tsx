import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("bmi-calculator");
export default function Page() { return <Client />; }
