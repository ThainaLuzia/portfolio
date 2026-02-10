(function () {
  emailjs.init("lsmIJwVx0hdpE2hi0"); // sua Public Key
})();

document.getElementById("contato").addEventListener("submit", function (event) {
  event.preventDefault();

  emailjs.sendForm("service_m8128kg", "template_q98qo8l", this).then(
    function () {
      alert("Mensagem enviada com sucesso!");
    },
    function (error) {
      alert("Erro ao enviar: " + JSON.stringify(error));
    }
  );
});
