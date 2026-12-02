import { portfolio } from "@/data/portfolio";
import { LinkedInIcon } from "@/components/Sidebar";

export default function Footer() {
  return (
    <footer className="footer">
      <h3>{portfolio.name}</h3>
      <p>{portfolio.name} — {portfolio.title}</p>
      <div className="socials">
        <a className="social-circle" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </div>
      <p className="copy">© {portfolio.name}. All Rights Reserved.</p>
    </footer>
  );
}
