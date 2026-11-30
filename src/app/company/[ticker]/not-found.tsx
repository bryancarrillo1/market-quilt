import Link from "next/link";
import { companies } from "@/data/companies";

export default function CompanyNotFound() {
  return (
    <div className="empty">
      <h1>We don&rsquo;t have a brief for that ticker</h1>
      <p>
        This app covers six companies for now:{" "}
        {companies.map((c, i) => (
          <span key={c.ticker}>
            {i > 0 ? ", " : ""}
            <Link href={`/company/${c.ticker}`}>{c.name}</Link>
          </span>
        ))}
        .
      </p>
      <p>
        <Link className="button" href="/">
          Back to Explore
        </Link>
      </p>
    </div>
  );
}
