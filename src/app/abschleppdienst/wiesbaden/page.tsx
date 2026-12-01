import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const metadata = cityMetadata("wiesbaden");

export default function Page() {
  return <CityPage slug="wiesbaden" />;
}
