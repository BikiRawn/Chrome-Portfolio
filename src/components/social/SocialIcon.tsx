import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Globe,
  Briefcase,
  Twitter,
  type LucideIcon,
} from "lucide-react";
import type { SocialPlatform } from "@/types/content";

const MAP: Record<SocialPlatform, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  upwork: Briefcase,
  email: Mail,
  resume: FileText,
  website: Globe,
  x: Twitter,
};

export function SocialIcon({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const Icon = MAP[platform] ?? Globe;
  return <Icon className={className} aria-hidden />;
}
