import { ButtonLink } from "@/components/ui/Button";
export const metadata = { title: "Checkout canceled" };
export default function CancelPage() { return <section className="mx-auto max-w-3xl px-4 py-20 text-center"><h1 className="text-4xl font-black">Cart not completed.</h1><p className="mt-4 text-pantry-muted">No payment was processed. Your cart should still be available so you can make changes.</p><ButtonLink href="/cart" className="mt-8">Back to cart</ButtonLink></section>; }
