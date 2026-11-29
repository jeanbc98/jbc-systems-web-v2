// Esperamos a que toda la página HTML cargue antes de ejecutar el código
document.addEventListener("DOMContentLoaded", () => {

  // Configura aquí tu número de WhatsApp con código de país (sin signos + ni espacios)
  const NUMERO_WHATSAPP = "51970707314";

  // Referencias a elementos del formulario cotizador
  const formCotizador = document.getElementById("formCotizador");
  const btnCopiarTexto = document.getElementById("btnCopiarTexto");

  // ---------------------------------------------------------
  // 1. FUNCIÓN PARA CONSTRUIR Y ABRIR ENLACE DE WHATSAPP
  // ---------------------------------------------------------
  function abrirWhatsApp(mensaje) {
    const numeroLimpio = NUMERO_WHATSAPP.replace(/\D/g, "");
    const textoCodificado = encodeURIComponent(mensaje);
    const url = `https://wa.me/${numeroLimpio}?text=${textoCodificado}`;
    window.open(url, "_blank");
  }

  // Conectamos todos los botones rápidos de WhatsApp (Navbar, Hero y Combos)
  const botonesDirectos = document.querySelectorAll(".btn-whatsapp-directo");
  botonesDirectos.forEach((boton) => {
    boton.addEventListener("click", (evento) => {
      evento.preventDefault();
      const mensaje = boton.getAttribute("data-mensaje");
      abrirWhatsApp(mensaje);
    });
  });

  // ---------------------------------------------------------
  // 2. COTIZADOR INTERACTIVO
  // ---------------------------------------------------------
  function generarMensajeCotizacion() {
    // Obtenemos todos los checkboxes marcados
    const marcados = document.querySelectorAll('input[name="servicio"]:checked');
    const listaServicios = Array.from(marcados).map((item) => `• ${item.value}`);

    const equipo = document.getElementById("tipoEquipo").value;
    const modalidad = document.getElementById("modalidad").value;
    const extra = document.getElementById("detalleExtra").value.trim();

    let mensaje = `Hola *JBC SYSTEMS*, quisiera cotizar soporte técnico:\n\n`;
    mensaje += `*Equipo:* ${equipo}\n`;
    mensaje += `*Modalidad:* ${modalidad}\n`;
    mensaje += `*Servicios requeridos:*\n`;
    mensaje += listaServicios.length > 0 ? listaServicios.join("\n") : "• Diagnóstico general";

    if (extra !== "") {
      mensaje += `\n\n*Detalle adicional:* ${extra}`;
    }

    return mensaje;
  }

  // Al enviar el formulario del cotizador, abre WhatsApp
  formCotizador.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const mensajeFinal = generarMensajeCotizacion();
    abrirWhatsApp(mensajeFinal);
  });

  // Botón para copiar el mensaje al portapapeles
  btnCopiarTexto.addEventListener("click", () => {
    const mensajeFinal = generarMensajeCotizacion();
    navigator.clipboard.writeText(mensajeFinal).then(() => {
      const textoOriginal = btnCopiarTexto.textContent;
      btnCopiarTexto.textContent = "✅ ¡Mensaje copiado!";
      setTimeout(() => {
        btnCopiarTexto.textContent = textoOriginal;
      }, 2000);
    });
  });

  // ---------------------------------------------------------
  // 3. ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ)
  // ---------------------------------------------------------
  const titulosAcordeon = document.querySelectorAll(".acordeon-titulo");
  titulosAcordeon.forEach((titulo) => {
    titulo.addEventListener("click", () => {
      const itemPadre = titulo.parentElement;
      itemPadre.classList.toggle("activo");
      
      // Cambiamos el símbolo + por − cuando se abre
      const signo = titulo.querySelector("span");
      signo.textContent = itemPadre.classList.contains("activo") ? "−" : "+";
    });
  });

});
