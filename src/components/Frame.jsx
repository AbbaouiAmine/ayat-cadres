/** A print shown in a black frame. */
export default function Frame({ product, lang }) {
  return (
    <div className={`frame ${product.orientation}`}>
      <img
        src={`${import.meta.env.BASE_URL}${product.image}`}
        alt={product.name[lang]}
        loading="lazy"
      />
    </div>
  );
}
