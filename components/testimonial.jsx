

export default function Testimonials() {
  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      {testimonial.map((item, index) => (
        <div key={index} style={{ textAlign: "center" }}>
          <img
            src={item.image}
            alt="user"
            width="60"
            height="60"
            style={{ borderRadius: "50%" }}
          />

          <div style={{ fontSize: "22px", color: "gold" }}>
            {"★".repeat(item.rating)}
          </div>
        </div>
      ))}
    </div>
  );
}