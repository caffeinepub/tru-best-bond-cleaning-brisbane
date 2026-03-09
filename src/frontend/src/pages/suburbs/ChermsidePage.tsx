import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function ChermsidePage() {
  const data = suburbs.find((s) => s.slug === "chermside")!;
  return <SuburbPage {...data} />;
}
