import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <div className="about__rule" aria-hidden />

        <div className="about__copy reveal">
          <p className="eyebrow">Сүүлчийн бүлэг · Хожмын тэмдэглэл</p>

          <h2 className="about__title display">
            Зарим жилүүд <br/>
            <span className="script">дуусахаас татгалздаг.</span>
          </h2>

          <div className="about__body">
            <p className="about__lede">
              Энэ бол ердөө вэб сайт биш. Энэ бол хагас нээлттэй үлдсэн
              жижигхэн авдар — киноны билет, хагас бичсэн тэмдэглэл, бид
              хэзээ ч буцааж өгөөгүй харандаанууд тэр авдар дотор үлдсэн.
              Олон жилийн дараа дурсамж зөөлөн, бага зэрэг бүдэг болоход
              энэ хэлхээг чангаахад л 7-2 ангийн нэгэн бүтэн өдөр гэнэт
              сэргэхийн тулд бид үүнийг бүтээлээ.
            </p>

            <p>
              Бид хорин долоулаа байсан, хамгийн чухал нь — бид нэг байсан.
              Сандлын төлөө хэрэлдэж байсан. Бусдад хэлж өгөхөд хэн ч
              ойлгохгүй гэх онигоонуудыг хамтдаа бүтээж байсан. Урт хуваалт
              хийж сурсан, уучлал гуйж сурсан, заримдаа хэн ч асуухгүйгээр
              нөгөөгийнхөө талд зогсож чаддагийг сурсан. Дөрөвдүгээр сард
              баруун цонхоор тусдаг гэрэл онцгой налуу унадаг байсан, тэр
              гэрлийг бид өөр өрөөнөөс ч насан туршдаа эрж хайсаар байх
              болно.
            </p>

            <p>
              Хэрэв та бидний нэг бол — тэр үеэс мэндчилье. Хэрэв та
              бидний нэг биш бол — энэ хуудаснуудтай зөөлөн хандаарай.
              Эдгээр нь бидний хадгалж чадсан бүх зүйл.
            </p>
          </div>

          <div className="about__sign">
            <span className="about__sign-pre">— бүх хайраараа,</span>
            <span className="about__sign-name">7-2 анги</span>
          </div>
        </div>

        {/* чимэглэлийн билет */}
        <aside className="about__ticket reveal" aria-hidden>
          <div className="about__ticket-perf" />
          <div className="about__ticket-body">
            <span className="about__ticket-eyebrow">нэг хүн</span>
            <span className="about__ticket-title display">
              7-2 <em>·</em> 2026
            </span>
            <span className="about__ticket-row">
              <span>Эгнээ</span><strong>27</strong>
            </span>
            <span className="about__ticket-row">
              <span>Суудал</span><strong>—</strong>
            </span>
            <span className="about__ticket-row">
              <span>Он</span><strong>’26</strong>
            </span>
            <span className="about__ticket-script script">
              Үүнийг хэзээд хадгалаарай.
            </span>
          </div>
          <div className="about__ticket-perf" />
          <div className="about__ticket-stub">
            <span>№ 0027</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
