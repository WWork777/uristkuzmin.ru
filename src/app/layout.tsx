import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Script from "next/script";

import { seoData } from "./utils/seoData";

const unbounded = localFont({
  src: [
    {
      path: "../../public/fonts/Unbounded-ExtraLight.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-Light.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-Regular.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-Medium.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-SemiBold.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-Bold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-ExtraBold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Unbounded-Black.ttf",
      weight: "800",
      style: "normal",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <head>
      <Script
          id="yandex-metrika"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
              })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
              
              ym(100793878, "init", {
                clickmap:true,
                trackLinks:true,
                accurateTrackBounce:true,
                webvisor:true
              });
            `,
          }}
        />
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/100793878"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
	</head>
      <body className={unbounded.className}>{children}</body>
    </html>
  );
}
