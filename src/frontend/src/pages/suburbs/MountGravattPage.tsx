import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function MountGravattPage() {
  const data = suburbs.find((s) => s.slug === "mount-gravatt")!;
  return <SuburbPage {...data} />;
}
