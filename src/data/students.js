// =============================================================
//  Манай 7-2 ангийн БҮХ өгөгдөл — нэг газар.
//  Засахдаа зөвхөн ЭНД засна. Бусад файлд гар хүрэх шаардлагагүй.
//
//  Зургуудын зам:
//    /images/students/boys/<нэр>.jpg
//    /images/students/girls/<нэр>.jpg
//    /images/teacher/bagsh.jpg
//    /images/gallery/<class|boys|girls>/<нэр>.jpg
//
//  Vite-ийн `public/` хавтасны үндэс рүү `/` нь заана. Шинэ зураг
//  нэмэх болгондоо тэр зурагаа `public/images/...` дотор хийж,
//  доорх замыг шинэчилж л болно.
// =============================================================

// SVG-ээр хийсэн нөөц зураг — жинхэнэ chibi бэлэн болоход солино.
const placeholderChibi = (initial) =>
  `data:image/svg+xml;utf8,` +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'>` +
      `<rect fill='#ebe2d3' width='400' height='500'/>` +
      `<circle cx='200' cy='205' r='95' fill='#b8954a'/>` +
      `<text x='200' y='235' font-family='Georgia, serif' font-size='96' font-style='italic' text-anchor='middle' fill='#faf6ee'>${initial}</text>` +
      `<text x='200' y='420' font-family='Arial, sans-serif' font-size='18' letter-spacing='2' text-anchor='middle' fill='#8a7a68'>ЗУРАГ ТУН УДАХГҮЙ</text>` +
      `</svg>`
  )

export const students = [
  // ----- Хөвгүүд (16) -----
  { id: 1,  name: 'Ананд.Б',         gender: 'boy',  image: '/images/students/boys/anand-b.jpg' },
  { id: 2,  name: 'Ананд.Х',         gender: 'boy',  image: placeholderChibi('А') },
  { id: 3,  name: 'Азарнагва.Н',     gender: 'boy',  image: '/images/students/boys/azarnagva.jpg' },
  { id: 4,  name: 'Аялгуу.Х',        gender: 'boy',  image: '/images/students/boys/aylguu.jpg' },
  { id: 5,  name: 'Баярхан.Б',       gender: 'boy',  image: '/images/students/boys/bayrhan.jpg' },
  { id: 6,  name: 'Золбоо.М',        gender: 'boy',  image: '/images/students/boys/zolboo.jpg' },
  { id: 7,  name: 'Идэр.Т',          gender: 'boy',  image: '/images/students/boys/ider.jpg' },
  { id: 8,  name: 'Итгэл.М',         gender: 'boy',  image: '/images/students/boys/anand-h.jpg' },
  { id: 9,  name: 'Мөнгөнтулга.Э',   gender: 'boy',  image: '/images/students/boys/mongontulga.jpg' },
  { id: 10, name: 'Оджаргал.Н',      gender: 'boy',  image: '/images/students/boys/odjargal.jpg' },
  { id: 11, name: 'Өнөболд.Б',       gender: 'boy',  image: '/images/students/boys/onobold.jpg' },
  { id: 12, name: 'Төгөлдөр.А',      gender: 'boy',  image: '/images/students/boys/togoldor.jpg' },
  { id: 13, name: 'Цогдэлгэр',       gender: 'boy',  image: '/images/students/boys/tsogdelger.jpg' },
  { id: 14, name: 'Чингүн.Б',        gender: 'boy',  image: '/images/students/boys/chingun.jpg' },
  { id: 15, name: 'Энхтүвшин.Э',     gender: 'boy',  image: '/images/students/boys/enhtuvshin.jpg' },
  { id: 16, name: 'Эрхэмбилэг.Г',    gender: 'boy',  image: '/images/students/boys/erhembileg.jpg' },

  // ----- Охид (11) -----
  { id: 17, name: 'Азхур.Г',         gender: 'girl', image: '/images/students/girls/azhur.jpg' },
  { id: 18, name: 'Ану.С',           gender: 'girl', image: '/images/students/girls/anu.jpg' },
  { id: 19, name: 'Анударь.Г',       gender: 'girl', image: '/images/students/girls/anudari.jpg' },
  { id: 20, name: 'Ариунхур.Г',      gender: 'girl', image: '/images/students/girls/ariunhur.jpg' },
  { id: 21, name: 'Марал-Од.О',      gender: 'girl', image: '/images/students/girls/maralod.jpg' },
  { id: 22, name: 'Мишээл.М',        gender: 'girl', image: '/images/students/girls/misheel.jpg' },
  { id: 23, name: 'Нандинбилиг.Н',   gender: 'girl', image: '/images/students/girls/nandinbileg.jpg' },
  { id: 24, name: 'Тэмүүлэн.Ч',      gender: 'girl', image: '/images/students/girls/temuulen.jpg' },
  { id: 25, name: 'Хүслэн.О',        gender: 'girl', image: '/images/students/girls/huslen.jpg' },
  { id: 26, name: 'Энхсондор.Б',     gender: 'girl', image: '/images/students/girls/enhsondor.jpg' },
  { id: 27, name: 'Энхцэцэг.Г',      gender: 'girl', image: '/images/students/girls/enhtsetseg.jpg' },
]

// =============================================================
//  Багшийн мэдээлэл
// =============================================================
export const teacher = {
  name: 'Одончимэг.Б',
  title: 'Анги хариуцсан багш · 7-2',
  yearsTeaching: 10,
  subject: 'Уран зохиол · Монгол хэл',
  image: '/images/teacher/bagsh.jpg',
  signature: 'Одончимэг.Б багш',
  bio: `Арван дөрвөн жилийн турш би ангиа орох бүртээ шинэ нүүр царайнуудтай тааралдсаар ирсэн — гэвч энэ 7-2 анги бол хатаж хадгалагдсан навч мэт миний цээжинд үлдэх анги. Тэд нарийн зүйлүүдийг анзаарахыг надад заасан: математикийн бодлого дээрх хагас инээмсэглэл, зээлсэн дэвтэрт үлдсэн анхааралтай гарын үсэг, хаалттай цонхоор хүртэл нэвтэрдэг тэр инээд хөөр.`,
}

// =============================================================
//  Зургийн сангийн зургууд — бүгд /public/images/gallery/ дотор
// =============================================================
export const galleryImages = {
  classGroup: [
    { src: '/images/gallery/class/class-1.jpg', caption: 'Бүх анги · хамтын зураг' },
    { src: '/images/gallery/class/class-2.jpg', caption: 'Анги хамтдаа' },
    { src: '/images/gallery/class/class-3.jpg', caption: 'Багштайгаа · ангийн зураг' },
    { src: '/images/gallery/class/class-4.jpg', caption: 'Дурсамжийн агшин' },
  ],
  boys: [
    { src: '/images/gallery/boys/boys-1.jpg', caption: 'Хөвгүүд хамтдаа' },
  ],
  girls: [
    { src: '/images/gallery/girls/girls-1.jpg', caption: 'Охид хамтдаа · I' },
    { src: '/images/gallery/girls/girls-2.jpg', caption: 'Охид хамтдаа · II' },
    { src: '/images/gallery/girls/girls-3.jpg', caption: 'Охид хамтдаа · III' },
    { src: '/images/gallery/girls/girls-4.jpg', caption: 'Охид хамтдаа · IV' },
  ],
  withTeacher: [
    { src: '/images/teacher/bagsh.jpg',         caption: 'Багш · хөрөг' },
    { src: '/images/gallery/class/class-3.jpg', caption: 'Багштайгаа · ангиараа' },
  ],
}

// "Бүгд" tab-д харагдах нэгдсэн жагсаалт — давхардлыг арилгасан.
export const allGalleryImages = [
  ...galleryImages.classGroup,
  ...galleryImages.girls,
  ...galleryImages.boys,
  { src: '/images/teacher/bagsh.jpg', caption: 'Багш · хөрөг' },
]

// Нүүр хуудасны том зураг — анги хамтдаа.
export const heroImage = '/images/gallery/class/class-3.jpg'
