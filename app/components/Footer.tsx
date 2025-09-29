export default function Footer() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="container py-10 text-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="text-neutral-600">© {new Date().getFullYear()} Cabin Studios. All rights reserved.</div>
        <div className="flex gap-4 text-neutral-600">
          <a href="/terms" className="hover:opacity-70">Terms</a>
          <a href="/privacy" className="hover:opacity-70">Privacy</a>
          <a href="/contact" className="hover:opacity-70">Contact</a>
        </div>
      </div>
    </footer>
  );
}
