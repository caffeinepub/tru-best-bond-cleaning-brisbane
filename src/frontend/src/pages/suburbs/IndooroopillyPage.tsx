import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function IndooroopillyPage() {
  const data = suburbs.find((s) => s.slug === "indooroopilly")!;
  return <SuburbPage {...data} />;
}
