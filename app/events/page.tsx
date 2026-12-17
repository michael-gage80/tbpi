import { Lead, Block, Endnote } from "@/components/editorial/Edition";
import { Archive } from "@/components/editorial/Archive";
export default function Events() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Events <em>and talks.</em>
          </>
        }
        intro="Our roundtables, public conversations and workshops bring researchers and policymakers together with the people affected by their decisions."
      />
      <Block title="Upcoming events">
        <p>
          There are no upcoming events listed. Subscribe to Policy Pulse to hear
          when we announce the next one.
        </p>
        <a className="ed-link mt-4" href="#newsletter">
          Get event updates
        </a>
      </Block>
      <Block title="Past events" tone="paper" id="archive">
        <Archive />
      </Block>
      <Endnote
        title="Host an event with us"
        href="/contact?type=events"
        label="Get in touch"
      />
    </div>
  );
}
