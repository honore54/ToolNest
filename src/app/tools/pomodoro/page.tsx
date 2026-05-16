import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("pomodoro");
export default function Page() { return <Client />; }
