import { SITE } from "@/lib/site";

export const metadata = {
  title: "privacy",
  robots: { index: false },
};

export default function Page() {
  return (
    <section className="document-padding mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center gap-4">
      <h1 className="retro-display font-serif">
        privacy <span className="italic text-primary">policy</span>
      </h1>
      <p className="text-muted-foreground">
        This page covers &ldquo;rclone&rdquo;, a private tool I use to back up my own server to my own Google Drive. It has one user, me, and isn&apos;t offered to anyone else.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
        <li>It can only see and change files in Google Drive that it created itself.</li>
        <li>It uses that access only to save, check, restore and remove backups. Backups are encrypted before they are uploaded.</li>
        <li>Nothing is shared with or sold to anyone, or used for advertising. The sign-in details stay on my server.</li>
        <li>Access can be removed at any time in the Google account&apos;s security settings.</li>
      </ul>
      <p className="text-muted-foreground">
        Questions: <a className="text-primary underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    </section>
  );
}
