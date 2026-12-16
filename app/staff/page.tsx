import { Lead, Block, Action } from "@/components/editorial/Edition";

export const metadata = {
  title: "Staff area",
  robots: { index: false },
};

export default function Staff() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Staff <em>area.</em>
          </>
        }
        intro="Resources and information for the TBPI team."
      />
      <Block title="Staff room">
        <p>
          Our shared space for staff resources is in development. To reach a
          member of the team, use our contact directory.
        </p>
        <Action href="/contact#team" inline>
          Contact directory
        </Action>
      </Block>
    </div>
  );
}
