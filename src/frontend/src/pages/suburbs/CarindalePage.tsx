import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function CarindalePage() {
  const data = suburbs.find((s) => s.slug === "carindale")!;
  return <SuburbPage {...data} />;
}
