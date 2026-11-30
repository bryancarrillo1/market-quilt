import { ExploreClient } from "@/components/ExploreClient";

export default function ExplorePage() {
  return (
    <>
      <div className="intro">
        <h1>Find a company worth a closer look</h1>
        <p>
          If you&rsquo;ve only owned funds, start with a business you already know. Pick a category,
          read a short brief, and decide whether the stock deserves more of your time. Deciding to pass
          is a good outcome too.
        </p>
      </div>
      <ExploreClient />
    </>
  );
}
