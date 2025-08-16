// skillsData.js
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaWordpress, FaGoogle, FaFacebook, 
  FaLightbulb, FaUsers, FaClock, FaMicrosoft, FaGithub, FaComments, FaAffiliatetheme,
  FaEdit, FaPenAlt
} from "react-icons/fa";
import { 
  SiTailwindcss, SiLaravel, SiWix, SiOpenai, SiShopify, SiNextdotjs, SiBootstrap, 
  SiFigma, SiCanva, SiVercel, SiPostman, SiGithub, SiDeepseek,
  SiGooglebard, SiCopilot, SiCursor, SiYoutube
} from "react-icons/si";
import { GrMysql } from "react-icons/gr";
import { GiArtificialIntelligence, GiVideoCamera } from "react-icons/gi";
import { MdVideoLibrary, MdEmail } from "react-icons/md";
import { VscCopilot, VscVscode } from "react-icons/vsc";
import { RiGeminiFill } from "react-icons/ri";

const skillsData = {
  title: "My Skills",
  description: `Here are some of the technical and soft skills I've mastered over the years 
  through real-world projects, freelancing, and continuous learning.`,
  categories: [
    {
      category: "Frontend Development",
      skills: [
        { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "JavaScript (Frontend)", icon: FaJs, color: "text-yellow-400" },
        { name: "React.js", icon: FaReact, color: "text-cyan-400" },
        { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
        { name: "Bootstrap", icon: SiBootstrap, color: "text-purple-500" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-400" },
      ],
    },
    {
      category: "Programming Languages & Frameworks",
      skills: [
        { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
        { name: "PHP", icon: FaPhp, color: "text-indigo-400" },
        { name: "Laravel", icon: SiLaravel, color: "text-red-500" },
      ],
    },
    {
      category: "CMS Platforms",
      skills: [
        { name: "WordPress", icon: FaWordpress, color: "text-blue-400" },
        { name: "Shopify", icon: SiShopify, color: "text-green-500" },
        { name: "Wix", icon: SiWix, color: "text-purple-400" },
      ],
    },
    {
      category: "Digital Marketing",
      skills: [
        { name: "SEO Optimization", icon: FaGoogle, color: "text-red-500" },
        { name: "Email Marketing", icon: MdEmail, color: "text-green-500" },
        { name: "Google Ads", icon: FaGoogle, color: "text-yellow-500" },
        { name: "Facebook Ads", icon: FaFacebook, color: "text-blue-600" },
        { name: "Affiliate Marketing", icon: FaAffiliatetheme, color: "text-purple-500" },
        { name: "Content Marketing", icon: FaPenAlt, color: "text-indigo-400" },
      ],
    },
    {
      category: "AI Tools",
      skills: [
        { name: "ChatGPT", icon: SiOpenai, color: "text-teal-400" },
        { name: "DeepSeek", icon: SiDeepseek, color: "text-blue-400" },
        { name: "Gemini", icon: RiGeminiFill, color: "text-yellow-400" },
        { name: "GitHub Copilot", icon: VscCopilot , color: "text-purple-400" },
        { name: "Cursor AI", icon: SiCursor, color: "text-green-400" },
        { name: "Midjourney", icon: GiArtificialIntelligence, color: "text-pink-500" },
        { name: "Runway", icon: MdVideoLibrary, color: "text-purple-500" },
      ],
    },
    {
      category: "Video Editing",
      skills: [
        { name: "Social Media Shorts", icon: GiVideoCamera, color: "text-purple-500" },
        { name: "Motion Graphics", icon: GiVideoCamera, color: "text-red-500" },
        { name: "Ads & Promotional Videos", icon: GiVideoCamera, color: "text-blue-500" },
        { name: "Tutorial / Training Videos", icon: GiVideoCamera, color: "text-green-400" },
        { name: "CapCut / After Effects", icon: GiVideoCamera, color: "text-yellow-400" },
      ],
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "VS Code", icon: VscVscode, color: "text-blue-500" },
        { name: "Git & GitHub", icon: SiGithub, color: "text-gray-300" },
        { name: "Figma", icon: SiFigma, color: "text-pink-400" },
        { name: "Canva", icon: SiCanva, color: "text-blue-400" },
        { name: "Vercel", icon: SiVercel, color: "text-white" },
        { name: "Postman", icon: SiPostman, color: "text-orange-500" },
      ],
    },
    {
      category: "Training / Tutorials",
      skills: [
        { name: "Coding Tutorials", icon: SiYoutube, color: "text-red-500" },
        { name: "Frontend Training", icon: SiYoutube, color: "text-purple-500" },
        { name: "Digital Marketing Training", icon: SiYoutube, color: "text-blue-500" },
        { name: "Freelancing Tutorials", icon: SiYoutube, color: "text-green-400" },
      ],
    },
    {
      category: "Soft Skills",
      skills: [
        { name: "Problem-solving", icon: FaLightbulb, color: "text-yellow-400" },
        { name: "Communication", icon: FaComments, color: "text-blue-400" },
        { name: "Team Collaboration", icon: FaUsers, color: "text-green-400" },
        { name: "Time Management", icon: FaClock, color: "text-orange-400" },
      ],
    },
  ],
};

export default skillsData;
