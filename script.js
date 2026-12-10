const formulario = document.querySelector("#formulario-pedido");
const resultado = document.querySelector("#resultado");
const formatoSoles = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN"
});

function formatearSoles(monto) {
  return formatoSoles.format(monto);
}

function registrarPedido(evento) {
  evento.preventDefault();
  resultado.replaceChildren();

  try {
    const cliente = formulario.elements.cliente.value.trim();
    const producto = formulario.elements.producto.value.trim();
    const cantidadTexto = formulario.elements.cantidad.value.trim();
    const precioTexto = formulario.elements.precio.value.trim();

    if (!cliente || !producto || !cantidadTexto || !precioTexto) {
      throw new Error("Completa todos los campos.");
    }

    const cantidad = Number(cantidadTexto);
    const precioUnitario = Number(precioTexto);

    if (!Number.isFinite(cantidad) || !Number.isFinite(precioUnitario)) {
      throw new Error("Cantidad y precio deben ser números válidos.");
    } else if (cantidad <= 0 || precioUnitario <= 0) {
      throw new Error("Cantidad y precio deben ser mayores que cero.");
    }

    const subtotal = cantidad * precioUnitario;
    const igv = subtotal * 0.18;
    const total = subtotal + igv;
    let descuento;
    if (total > 200) {
      descuento = total * 0.10;
    } else {
      descuento = 0;
    }
    const totalPagar = total - descuento;

    const pedido = {
      cliente,
      producto,
      cantidad,
      precioUnitario,
      subtotal,
      igv,
      total,
      descuento,
      totalPagar
    };

    const panel = document.createElement("div");
    panel.className = "success";
    const titulo = document.createElement("h2");
    titulo.textContent = "Pedido registrado";
    panel.append(titulo);

    const detalles = [
      `Cliente: ${cliente}`,
      `Producto: ${producto}`,
      `Cantidad: ${cantidad}`,
      `Subtotal: ${formatearSoles(subtotal)}`,
      `IGV (18%): ${formatearSoles(igv)}`,
      `Total: ${formatearSoles(total)}`,
      `Descuento: ${formatearSoles(descuento)}`,
      `Total a pagar: ${formatearSoles(totalPagar)}`
    ];

    detalles.forEach((detalle) => {
      const parrafo = document.createElement("p");
      parrafo.textContent = detalle;
      panel.append(parrafo);
    });

    resultado.append(panel);
    console.log(JSON.stringify(pedido, null, 2));
  } catch (error) {
    const mensaje = document.createElement("p");
    mensaje.className = "error";
    mensaje.textContent = error instanceof Error
      ? error.message
      : "Ocurrió un error al registrar el pedido.";
    resultado.append(mensaje);
  }
}

formulario.addEventListener("submit", registrarPedido);
