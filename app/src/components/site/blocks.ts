import type { Bilingual } from "./copy";
import { sitePath } from "../../lib/site-path";

export type Testimonial = {
  quote: Bilingual;
  author: Bilingual;
  role: Bilingual;
};

export type Brand = { name: string; mark: "cafe-sign" | "via-chevron"; src: string };

export const brands: Brand[] = [{ name: "VIA Rental", mark: "via-chevron", src: sitePath("/assets/brands/via-rental.png") }];

export const testimonials: Testimonial[] = [
  {
    quote: {
      en: "I was about to paint two of my trucks and did not know where to start: the painter kept asking 'which colours', and I could not picture how it would look in real life. They made a video with my truck in the livery I chose, and I literally showed it to the painter from my phone. They painted it on the first attempt, with no test sprays and no repaints.",
      ru: "Я собирался красить два своих тягача и не знал, с чего начать: маляр спрашивал «какие цвета», а я не понимал, как это будет выглядеть вживую. Мне сделали видео с моим тягачом в выбранной ливрее, и я буквально показал его маляру с телефона. Покрасили с первого раза, без проб и перекрасок.",
    },
    author: { en: "Owner", ru: "Владелец" },
    role: { en: "VIA Rental, road freight", ru: "VIA Rental, грузоперевозки" },
  },
  {
    quote: {
      en: "We were opening after a renovation and did not understand how to show that we are not 'just another coffee shop'. They sent the video a day before the launch. I posted it to stories in the morning, and by lunch three people came in and said: 'From the video we understood that it is warm here'. The music and the voiceover were approved on the first attempt, there were no revisions at all, not even on the light.",
      ru: "Мы открывались после ремонта и не понимали, как показать, что у нас не «ещё одна кофейня». Прислали видео за день до запуска. Я выложил его в сторис утром, и к обеду пришли три человека, которые сказали: «Мы по видео поняли, что у вас тут тепло». Музыку и озвучку утвердили с первого раза, правок не было вообще, даже по свету.",
    },
    author: { en: "Owner", ru: "Владелец" },
    role: { en: "Счастливые люди cafe", ru: "Кафе «Счастливые люди»" },
  },
];

export const clientsCopy = {
  title: { en: "Clients", ru: "Клиенты" },
  meta: { en: "Feedback", ru: "Отзывы" },
  quoteLabel: { en: "Feedback", ru: "Отзыв" },
};
