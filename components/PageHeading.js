export default function PageHeading({ title, text, children }) {
  return (
    <div className="bg-gradient-to-r from-brand to-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
        <h1 className="text-4xl font-extrabold md:text-5xl">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-lg text-red-100">{text}</p>}
        {children}
      </div>
    </div>
  );
}
