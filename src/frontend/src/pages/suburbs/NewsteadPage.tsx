import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function NewsteadPage() {
  const data = suburbs.find((s) => s.slug === "newstead")!;
  return <SuburbPage {...data} />;
}
