import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./Slider.css";

export default function Slider({ slides }) {
  return (
    <div className="slider">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4200, disableOnInteraction: false }}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="slider__card">
              <span className="slider__tag">{s.tag}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}