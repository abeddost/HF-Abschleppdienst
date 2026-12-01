import { CityPage, cityMetadata } from "@/components/content/CityPage";

export const metadata = cityMetadata("mainz");

export default function Page() {
  return <CityPage slug="mainz" />;
}
