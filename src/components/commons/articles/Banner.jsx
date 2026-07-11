/** @format */

export default function Banner({title,cover}) {
  return (
    <>
      {/* Article cover image */}
      <div className='overflow-hidden rounded-2xl mb-6 shadow'>
        <img
          alt={title}
          className='w-full h-64 object-cover'
          src={cover}
        />
      </div>
    </>
  );
}
