import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const metadata = cityMetadata("frankfurt");

export default function Page() {
  return <CityPage slug="frankfurt" />;
}
