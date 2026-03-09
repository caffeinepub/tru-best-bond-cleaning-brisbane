import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function SouthBrisbanePage() {
  const data = suburbs.find((s) => s.slug === "south-brisbane")!;
  return <SuburbPage {...data} />;
}
