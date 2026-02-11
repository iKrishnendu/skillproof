export default function Footer() {
  return (
    <footer className="w-full border-t mt-20">
      <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-4">
        <p>© {new Date().getFullYear()} SkillProof. All rights reserved.</p>

        <div className="flex gap-4">
          <a href="#" className="hover:underline">
            Privacy
          </a>
          <a href="#" className="hover:underline">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
