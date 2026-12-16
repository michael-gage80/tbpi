import { publications } from "@/lib/publications";
import { Action } from "@/components/editorial/Edition";

export function FeaturedPublication() {
  const featured = publications[0];
  return (
    <Action href={"/research/" + featured.slug} inline>
      Featured white paper
    </Action>
  );
}
