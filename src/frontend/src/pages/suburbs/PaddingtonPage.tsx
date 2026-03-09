import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function PaddingtonPage() {
  const data = suburbs.find((s) => s.slug === "paddington")!;
  return <SuburbPage {...data} />;
}
