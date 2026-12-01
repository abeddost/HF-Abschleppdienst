import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const metadata = cityMetadata("darmstadt");

export default function Page() {
  return <CityPage slug="darmstadt" />;
}
