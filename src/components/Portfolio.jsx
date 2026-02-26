import { useState } from "react";

export default function Portfolio({ name, description, image, link }) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-xl cursor-pointer"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <img
        src={image}
        alt={name}
        className={`w-full h-[600px] object-cover transition-transform duration-500 ${show ? "scale-110" : "scale-100"}`}
      />

      {/* <div
        className={`
        absolute inset-0 flex flex-col justify-center items-center p-6 text-center
        bg-black/20 backdrop-blur-md transition-opacity duration-300
        ${show ? "opacity-100" : "opacity-0"}
      `}
      >
        <h1 className="text-black text-xl font-bold mb-3">{name}</h1>
        <p className="text-gray-800 text-sm md:text-base leading-relaxed">
          {description}
        </p>
      </div> */}

      <div
        className={`
    absolute inset-0 flex flex-col justify-center items-center p-6 text-center
    bg-black/40 backdrop-blur-md transition-opacity duration-300
    ${show ? "opacity-100" : "opacity-0"}
  `}
      >
        {/* تغيير النص للأبيض ليتناسب مع تأثير الزجاج المظلم */}
        <h1 className="text-white text-2xl font-bold mb-3 tracking-tight">
          {name}
        </h1>
        <p className="text-gray-100 text-sm md:text-base leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
}
