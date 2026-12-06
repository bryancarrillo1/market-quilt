import Link from "next/link";
import { getPublishedCompanies } from "@/data/catalog";

export default function CompanyNotFound() {
  const count = getPublishedCompanies().length;
  return (
    <div className="empty">
      <h1>We don&rsquo;t have a brief for that ticker</h1>
      <p>
        This app covers {count} companies so far. Search for one by name or ticker, or browse by sector or idea on
        Explore.
      </p>
      <p>
        <Link className="button" href="/">
          Back to Explore
        </Link>
      </p>
    </div>
  );
}
