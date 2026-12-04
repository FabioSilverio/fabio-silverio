import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href={profile.instagram} target="_blank" rel="noopener noreferrer">{profile.instagramHandle}</a>
    </footer>
  );
}
