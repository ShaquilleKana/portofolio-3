import Image from "next/image";
import PortraitNote from "@/components/PortraitNote";

const skills = [
  { name: "YOLO", image: "yolo.png", group: "upper" },
  { name: "Streamlit", image: "streamlit.png", group: "upper" },
  { name: "Roboflow", image: "roboflow.png", group: "upper" },
  { name: "REST API", image: "rest-api.png", group: "upper" },
  { name: "React", image: "react.png", group: "upper" },
  { name: "Next.js", image: "nextjs.png", group: "upper" },
  { name: "MySQL", image: "mysql.png", group: "lower" },
  { name: "Laravel", image: "laravel.png", group: "lower" },
  { name: "Flutter", image: "flutter.png", group: "lower" },
  { name: "Dart", image: "dart.png", group: "lower" },
  { name: "Computer Vision", image: "computer-vision.png", group: "lower" },
  { name: "Python", image: "python.png", group: "lower" },
];

const navigation = [
  { label: "Home", href: "#home", image: "/images/home.png", width: 437 },
  { label: "Experiences", href: "#experience", image: "/images/experience.png", width: 404 },
  { label: "Projects", href: "#projects", image: "/images/projects.png", width: 455 },
  { label: "Contact", href: "#contact", image: "/images/contact.png", width: 416 },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/ShaquilleKana", image: "github-badge.png", width: 2172, height: 724 },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/shaquille-kana/", image: "linkedin-badge.png", width: 2172, height: 724 },
  { name: "Instagram", href: "https://www.instagram.com/shaquille_kana/", image: "instagram-badge.png", width: 2172, height: 724 },
];

function SkillCard({ name, image }: { name: string; image: string }) {
  return (
    <li className="skill-card">
      <Image className="skill-card__image" src={`/images/SkillIcon/${image}`} alt={name} width={96} height={96} />
    </li>
  );
}

export default function ChalkboardPortfolio() {
  const upperSkills = skills.filter((skill) => skill.group === "upper");
  const lowerSkills = skills.filter((skill) => skill.group === "lower");

  return (
    <section className="board-content" aria-label="Shaq's portfolio introduction">
      <nav className="social-links" aria-label="Social media">
        {socialLinks.map((social) => (
          <a className="social-links__item" href={social.href} key={social.name} target="_blank" rel="noreferrer" aria-label={social.name}>
            <Image src={`/images/Social/${social.image}`} alt={social.name} width={social.width} height={social.height} />
          </a>
        ))}
      </nav>

      <div className="welcome-note" id="home">
        <p className="handwritten greeting">Hello, I&apos;m</p>
        <h1 className="handwritten name">Shaq.</h1>
        <span className="chalk-underline" aria-hidden="true" />
        <span className="chalk-spark" aria-hidden="true">{"\u2726"}</span>
      </div>

      <p className="intro-copy">
        I build applications that solve real problems, from backend systems to interactive digital experiences.
      </p>

      <PortraitNote />

      <div className="skills-cluster skills-cluster--upper" id="skills" aria-label="Technical skills">
        <ul className="skills-grid">
          {upperSkills.map((skill) => <SkillCard key={skill.name} name={skill.name} image={skill.image} />)}
        </ul>
      </div>
      <div className="skills-cluster skills-cluster--lower" aria-hidden="false">
        <ul className="skills-grid">
          {lowerSkills.map((skill) => <SkillCard key={skill.name} name={skill.name} image={skill.image} />)}
        </ul>
      </div>

      <a className="projects-doodle" id="projects" aria-label="Explore projects">
        <Image className="chalk-laptop" src="/images/Laptop.png" alt="" width={1152} height={768} />
      </a>

      <nav className="chalk-nav" aria-label="Portfolio navigation">
        {navigation.map((item) => (
          <a className={`chalk-nav__item${item.label === "Home" ? " is-active" : ""}`} href={item.href} key={item.label} aria-current={item.label === "Home" ? "page" : undefined}>
            <Image className="chalk-nav__image" src={item.image} alt="" width={item.width} height={item.width} />
            <span className="chalk-nav__label">{item.label}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
