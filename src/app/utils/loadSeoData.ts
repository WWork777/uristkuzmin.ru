// import seoData from "../data/seo.json";

// type SeoMeta = {
//   title: string;
//   description: string;
//   keywords: string;
//   og_title: string;
//   og_description: string;
// };

// type SeoCategory = Record<string, SeoMeta> | SeoMeta;

// const seo: Record<string, SeoCategory> = seoData;

// export const getSeoMeta = (category: string, slug?: string): SeoMeta => {
//   const categoryData = seo[category];

//   if (!categoryData) {
//     return getDefaultSeo();
//   }

//   if (isSeoMeta(categoryData)) {
//     return categoryData;
//   }

//   if (slug && slug in categoryData) {
//     return categoryData[slug];
//   }

//   if ("default" in categoryData) {
//     return categoryData["default"];
//   }

//   return getDefaultSeo();
// };

// const isSeoMeta = (obj: any): obj is SeoMeta => {
//   return (
//     typeof obj === "object" &&
//     obj !== null &&
//     "title" in obj &&
//     "description" in obj &&
//     "keywords" in obj &&
//     "og_title" in obj &&
//     "og_description" in obj
//   );
// };

// const getDefaultSeo = (): SeoMeta => ({
//   title: "Страница не найдена",
//   description: "Информация не найдена",
//   keywords: "",
//   og_title: "Ошибка 404",
//   og_description: "Запрошенная страница не найдена.",
// });
