import PageHeading from "@/components/PageHeading";
import Tracker from "@/components/Tracker";

export const metadata = { title: "Track Order | FriendlyPizzaria" };

export default function TrackPage() {
  return (
    <>
      <PageHeading title="Track Your Order" text="See exactly where your pizza is, from oven to doorstep." />
      <Tracker />
    </>
  );
}
