import { asset } from "../lib/hooks";
import "./OrgPill.css";

/** Small brand pill marking work done at an organisation. */
export function OrgPill({ org, size = "sm", href }: { org: "thorogood"; size?: "sm" | "md"; href?: string }) {
  if (org !== "thorogood") return null;
  const img = <img src={asset("logos/thorogood-mark.png")} alt="Thorogood Associates" width={66} height={13} />;
  return href ? (
    <a className={`org-pill is-${size}`} href={href} target="_blank" rel="noreferrer" title="Thorogood Associates">
      {img}
    </a>
  ) : (
    <span className={`org-pill is-${size}`} title="Thorogood Associates">
      {img}
    </span>
  );
}
