export default function Image() {
  return (
    <div className="hidden md:block bg-blue-600 p-10 text-white relative">
      <h2 className="text-3xl font-bold leading-tight mb-4">
        به خانواده DevMinds بپیوند!
      </h2>
      <p className="text-sm text-blue-100 leading-relaxed">
        عضویت رایگان است و فقط چند ثانیه طول می‌کشد تا وارد دنیای آموزش حرفه‌ای شوید.
      </p>
      <img
        src="/images/register-illustration.svg"
        alt="Register Illustration"
        className="absolute bottom-0 left-0 w-60 opacity-30"
      />
    </div>
  );
}
