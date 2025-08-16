import { FaCode, FaWordpress, FaSearch, FaFacebook, FaGoogle, FaVideo, FaEnvelopeOpenText, FaBullhorn } from "react-icons/fa";
import { SiShopify, SiWix } from "react-icons/si";

const servicesData = {
  title: "Services",
  subtitle: "High-quality web development and digital marketing services tailored to grow your business online.",
  services: [
    {
      name: "Website Development",
      description: "Building modern, responsive, and user-friendly websites using the latest technologies.",
      icon: FaCode
    },
    {
      name: "CMS Platforms (WordPress, Shopify, Wix)",
      description: "Creating and customizing CMS-based websites for different industries with optimized performance.",
      icon: FaWordpress
    },
    {
      name: "SEO Optimization",
      description: "Improving website visibility on search engines through advanced SEO strategies.",
      icon: FaSearch
    },
    {
      name: "Facebook Ads Campaign",
      description: "Targeted Facebook ads to reach the right audience and increase conversions.",
      icon: FaFacebook
    },
    {
      name: "Google Ads Campaign",
      description: "Running high-converting Google Ads to boost brand awareness and sales.",
      icon: FaGoogle
    },
    {
      name: "Video Content Creation & Marketing",
      description: "Creating engaging video content and promoting it across platforms for maximum reach.",
      icon: FaVideo
    },
    {
      name: "Email Marketing",
      description: "Designing and managing email campaigns to nurture leads and boost engagement.",
      icon: FaEnvelopeOpenText
    },
    {
      name: "Digital Marketing Strategy",
      description: "Comprehensive digital marketing plans covering social media, ads, SEO, and content.",
      icon: FaBullhorn
    }
  ]
};

export default servicesData;