import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("binary-converter");
export default function Page() { return <Client />; }
