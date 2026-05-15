export default function FitBiteApp() {
  const products = [
    {
      name: "Protein Bowl",
      calories: 450,
      protein: "35g",
      price: "$120 MXN",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      name: "Green Salad",
      calories: 280,
      protein: "15g",
      price: "$95 MXN",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop"
    },
    {
      name: "Healthy Wrap",
      calories: 390,
      protein: "28g",
      price: "$110 MXN",
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5f7f4] text-gray-800">
      <header className="bg-gradient-to-r from-green-700 to-green-500 text-white py-20 px-6 text-center shadow-lg">
        <h1 className="text-6xl font-bold mb-4">FitBite</h1>
        <p className="text-xl max-w-2xl mx-auto">
          Plataforma web de comida saludable personalizada diseñada para estudiantes y personas con un estilo de vida activo.
        </p>

        <button className="mt-8 bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
          Explorar menú
        </button>
      </header>

      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          ¿Qué es FitBite?
        </h2>

        <div className="bg-white rounded-3xl shadow-md p-8 leading-8 text-lg">
          FitBite es una plataforma enfocada en facilitar el acceso a comida saludable mediante una experiencia moderna, intuitiva y personalizada. Los usuarios pueden consultar productos, revisar información nutricional y realizar pedidos desde cualquier dispositivo.
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-8 px-6">
        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          Funcionalidades Principales
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Registro e inicio de sesión",
            "Catálogo de comida saludable",
            "Información nutricional",
            "Carrito de compras",
            "Personalización de alimentos",
            "Historial de pedidos"
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow hover:-translate-y-1 transition"
            >
              <h3 className="font-semibold text-xl text-green-700 mb-2">
                {item}
              </h3>
              <p>
                Funcionalidad diseñada para mejorar la experiencia del usuario dentro de la plataforma.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          Menú Saludable
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-green-700 mb-2">
                  {product.name}
                </h3>

                <p className="mb-2">Calorías: {product.calories}</p>
                <p className="mb-2">Proteína: {product.protein}</p>
                <p className="mb-4 font-semibold">{product.price}</p>

                <button className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition">
                  Agregar al carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 px-6 mt-10 shadow-inner">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-green-700 mb-6">
            Tecnologías Utilizadas
          </h2>

          <div className="grid md:grid-cols-5 gap-4 mt-10">
            {[
              "HTML5",
              "CSS3",
              "JavaScript",
              "Firebase",
              "Netlify"
            ].map((tech, index) => (
              <div
                key={index}
                className="bg-[#f5f7f4] rounded-2xl p-6 font-semibold shadow"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white text-center py-8 mt-12">
        <p className="text-lg">Proyecto Universitario — FitBite © 2026</p>
      </footer>
    </div>
  );
}
