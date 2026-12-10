import { profile } from "../../content";

export const Footer = () => (
    <footer className="border-t border-white/10 bg-navy-950 py-8 text-sm text-white/65">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
                &copy; {new Date().getFullYear()} {profile.name}. {profile.title}, {profile.location}.
            </p>
            <p className="font-mono text-xs">Built with React, Vite, TypeScript and Tailwind CSS.</p>
        </div>
    </footer>
);
