/** @format */

export default function Title({ title, description }) {
  return (
    <>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
    </>
  );
}
