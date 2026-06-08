window.compartirWhatsApp = function () {

    const url = "https://nachoo-a.github.io/00/";

    const mensaje = encodeURIComponent(
        "📦 Stock actualizado del sistema:\n" +
        url +
        "\n\n✔ Podés abrirlo desde cualquier dispositivo"
    );

    window.open(`https://wa.me/?text=${mensaje}`, "_blank");
};