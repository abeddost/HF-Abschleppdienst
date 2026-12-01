import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const metadata = cityMetadata("ruesselsheim");

export default function Page() {
  return <CityPage slug="ruesselsheim" />;
}
