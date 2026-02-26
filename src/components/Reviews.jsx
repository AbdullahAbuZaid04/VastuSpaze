export default function Reviews({ name, title, review, image }) {
  return (
    <div className="p-8 border border-gray-300 rounded-2xl flex flex-col hover:shadow-lg transition-shadow duration-300">
      <p className="text-gray-600 mb-8">{review}</p>

      <div className="flex items-center gap-4 mt-auto">
        <img
          src={image}
          alt={name}
          className="w-14 h-14 object-cover rounded-full ring-2 ring-gray-50"
        />
        <div>
          <h3 className="font-bold text-gray-900 leading-tight">{name}</h3>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
        </div>
      </div>
    </div>
  );
}
