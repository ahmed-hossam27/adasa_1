import siteData from "../data/posts.json";

export const posts = siteData.posts;
export const categories = siteData.categories;
export const siteInfo = siteData.siteInfo;

const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

const toArabicDigits = (value) => {
  return value.replace(/[0-9]/g, (digit) => arabicDigits[Number(digit)]);
};

const arabicMonths = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

export const formatArabicDate = (isoDate) => {
  const parsed = new Date(isoDate);
  const day = toArabicDigits(String(parsed.getDate()));
  const month = arabicMonths[parsed.getMonth()];
  const year = toArabicDigits(String(parsed.getFullYear()));
  return `${day} ${month} ${year}`;
};

export const getPostBySlug = (slug) => {
  return posts.find((post) => post.slug === slug);
};

export const getFeaturedPosts = () => {
  return posts.filter((post) => post.featured);
};

export const getLatestPosts = (count) => {
  return [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
};

export const getRelatedPosts = (currentSlug, category, count) => {
  return posts
    .filter((post) => post.slug !== currentSlug && post.category === category)
    .slice(0, count);
};

const categoryIcons = {
  إضاءة: "fa-solid fa-sun",
  بورتريه: "fa-solid fa-user",
  "مناظر طبيعية": "fa-solid fa-mountain-sun",
  تقنيات: "fa-solid fa-sliders",
  معدات: "fa-solid fa-camera-retro",
};

export const getCategoryIcon = (categoryName) => {
  return categoryIcons[categoryName] ?? "fa-solid fa-camera";
};
