import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function WoolloongabbaPage() {
  const data = suburbs.find((s) => s.slug === "woolloongabba")!;
  return <SuburbPage {...data} />;
}
