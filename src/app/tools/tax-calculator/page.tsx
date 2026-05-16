import { generateToolMetadata } from "@/lib/tools";
import Client from "./Client";

export const metadata = generateToolMetadata("tax-calculator");

export default function Page() {
  return <Client />;
}
