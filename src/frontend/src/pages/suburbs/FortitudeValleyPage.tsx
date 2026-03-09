import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function FortitudeValleyPage() {
  const data = suburbs.find((s) => s.slug === "fortitude-valley")!;
  return <SuburbPage {...data} />;
}
