{
  const mensagem = "Olá, Cittàmore! Vim pelo site e quero fazer um pedido.";
  const link = `https://wa.me/5537988050589?text=${encodeURIComponent(mensagem)}`;

  for (const botao of document.querySelectorAll("a.whatsapp")) {
    botao.href = link;
    botao.target = "_blank";
    botao.rel = "noopener noreferrer";
  }
}

{
  const revelaveis = document.querySelectorAll(".revela");
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      }
    },
    { threshold: 0.15 },
  );

  document.documentElement.classList.add("com-movimento");
  for (const elemento of revelaveis) {
    observador.observe(elemento);
  }
}
