import { Github, Linkedin, Mail } from "lucide-react"
import { SiX } from "react-icons/si"

export const resume = "https://drive.google.com/file/d/1pOArg3MmfwZaG7pQvGkgUHIeXUKZmoMZ/view?usp=sharing"
export const github = "https://github.com/harshwadari"
export const address = "harshwadari@gmail.com"
export const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + address

const profiles = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/harsh-wadari/", Icon: Linkedin },
  { name: "GitHub", href: github, Icon: Github },
  { name: "X", href: "https://x.com/harsh_wadari", Icon: SiX },
  { name: "Email via Gmail", href: gmail, Icon: Mail },
]

export function SocialLinks({ includeEmail = true }) {
  return profiles.map(({name, href, Icon}) => !includeEmail && href === gmail ? null : (
    <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}
      className="flex size-12 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary">
      <Icon size={name === "X" ? 17 : 20} />
    </a>
  ))
}
