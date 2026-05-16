import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";
export const metadata = generateToolMetadata("currency-converter");
export default function Page() { return <Client />; }
