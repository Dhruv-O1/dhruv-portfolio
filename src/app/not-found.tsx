import Link from "next/link";
import { Container, Eyebrow } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-32">
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-4 font-heading text-5xl">This page does not exist.</h1>
      <Link href="/" className="mt-8 inline-block underline underline-offset-4 hover:text-accent">
        Go to the home page
      </Link>
    </Container>
  );
}
