import SuburbPage from "./SuburbPage";
import { suburbs } from "./index";

export default function ToowongPage() {
  const data = suburbs.find((s) => s.slug === "toowong")!;
  return <SuburbPage {...data} />;
}
