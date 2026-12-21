import { site } from "../data/site";
import { SoftLink } from "./SoftLink";

export function SiteHeader() {
  return (
    <header className="top">
      <SoftLink className="top-name" to="/">
        {site.name}
      </SoftLink>
    </header>
  );
}
