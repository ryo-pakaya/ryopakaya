
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ryo Pakaya",
  url: "https://ryopakaya.com",
  image: "https://ryopakaya.com/images/profile/ryo-portrait.png",
  jobTitle: ["Software Engineer", "Content Creator"],
  description:
    "Software Engineer and Content Creator exploring technology, creativity, and digital experiences.",
  sameAs: [
    "https://www.instagram.com/ryo.pakaya/",
    "https://www.tiktok.com/@ryo.pakaya",
    "https://github.com/ryo-pakaya",
    "https://www.youtube.com/@ceritaryo",
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
