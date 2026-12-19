import { PageHero } from "@/components/sections/shared/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-center">
      <PageHero title="404" intro="We could not find this page. It may have moved, or the link may be wrong.">
        <div className="mt-8">
          <Button href="/">Back to home</Button>
        </div>
      </PageHero>
    </main>
  );
}
