import Link from "next/link";
import { cacheLife } from "next/cache";

export async function Footer() {
  "use cache";
  cacheLife("days");

  const currentYear = new Date().getFullYear();
  return (
    <footer className="pb-16 text-center">
      <p>
        <span>Copyright &copy; {currentYear} - </span>
        {<Link href="/">The Blog</Link>}
      </p>
    </footer>
  );
}
