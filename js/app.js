const datos = {
  ventas: {
    titulo: "Ventas por Locatario",
    grafica: [
      { nombre: "Sr. Taco-T", monto: 4800, detalle: "Sr. Taco-T: $4,800 en ventas del día." },
      { nombre: "Antogitos mexicanos Berenais", monto: 6200, detalle: "Antogitos mexicanos Berenais: $6,200 en ventas del día." },
      { nombre: "La cosina de Laura", monto: 5100, detalle: "La cosina de Laura: $5,100 en ventas del día." }
    ],
    filas: [
      ["Sr. Taco-T", "13:00 a 21:00", "$4,800", "Tacos al comal y pozole (vie-dom)"],
      ["Antogitos mexicanos Berenais", "18:00 a 00:00", "$6,200", "Gorditas, huaraches y pambazos"],
      ["La cosina de Laura", "08:00 a 20:00", "$5,100", "Desayunos, comida corrida y cenas ligeras"]
    ]
  },

  inventario: {
    titulo: "Inventario — Recetas",
    filas: [
      ["Tacos al comal (Sr. Taco-T)", "Bistec, aguja, costilla, longaniza, tortilla, salsa", "Disponible"],
      ["Pozole especial vie-dom (Sr. Taco-T)", "Maíz pozolero, carne de cerdo/pollo, rábano, lechuga, orégano", "Disponible"],
      ["Gorditas, huaraches y pambazos (Berenais)", "Masa de maíz o pan telera, chicharrón, suadero o pollo, salsa", "Disponible"],
      ["Chilaquiles y huevos (La cosina de Laura)", "Totopos, salsa verde/roja, huevos, crema, queso, cebolla", "Disponible"],
      ["Comida corrida y cenas ligeras (La cosina de Laura)", "Sopa del día, guisado principal, arroz, frijoles, ensalada", "Disponible"]
    ]
  },

  locatarios: {
    titulo: "Locatarios — Itacate Veloz",
    locales: [
      {
        nombre: "Sr. Taco-T",
        experiencia: "1 año en Itacate Veloz",
        calificacion: "4 estrellas",
        horario: "13:00 a 21:00 horas",
        resena: "Tacos de bistec, aguja, costilla y longaniza asados a comal sin exceso de grasa, con menú especial de pozole de viernes a domingo.",
        menu: "Tacos (bistec, aguja, costilla, longaniza) y Pozole (viernes a domingo)"
      },
      {
        nombre: "Antogitos mexicanos Berenais",
        experiencia: "3 años en Itacate Veloz",
        calificacion: "5 estrellas",
        horario: "18:00 a 00:00 horas",
        resena: "Antojitos tradicionales preparados al momento con opción a elegir entre chicharrón, suadero o pollo.",
        menu: "Gorditas, huaraches y pambazos (chicharrón, suadero o pollo)"
      },
      {
        nombre: "La cosina de Laura",
        experiencia: "6 meses en Itacate Veloz",
        calificacion: "4.5 estrellas",
        horario: "08:00 a 20:00 horas",
        resena: "Servicio continuo desde la mañana con desayunos, comida corrida como especialidad de la casa y opciones ligeras para cenar.",
        menu: "Desayunos (huevos y chilaquiles), comida corrida y cenas ligeras"
      }
    ]
  }
};

$(document).ready(function () {
  let vistaActual = "ventas";

  function cargarVista(vista) {
    vistaActual = vista;
    $("#buscador").val("");
    const $area = $("#areaPrincipal").hide();

    if (vista === "ventas") {
      $("#tituloVista").text(datos.ventas.titulo);
      const maxMonto = Math.max(...datos.ventas.grafica.map((g) => g.monto));

      let barrasHtml = '<div class="grafico">';
      datos.ventas.grafica.forEach((g) => {
        const alto = Math.round((g.monto / maxMonto) * 100);
        barrasHtml += `
          <div class="barra-item" data-detalle="${g.detalle}">
            <span>$${g.monto}</span>
            <div class="barra" style="height: ${alto}%;"></div>
            <small>${g.nombre}</small>
          </div>
        `;
      });
      barrasHtml += "</div>";

      const tablaHtml = construirTabla(["Locatario", "Horario", "Ventas", "Resumen"], datos.ventas.filas);
      $area.html(barrasHtml + tablaHtml + '<div id="detalleBox" class="detalle">Selecciona o pasa el cursor sobre un elemento.</div>').fadeIn(200);
    }

    if (vista === "inventario") {
      $("#tituloVista").text(datos.inventario.titulo);
      const tablaHtml = construirTabla(["Receta", "Ingredientes / Insumos", "Estado"], datos.inventario.filas);
      $area.html(tablaHtml + '<div id="detalleBox" class="detalle">Haz clic en una receta para ver su detalle.</div>').fadeIn(200);
    }

    if (vista === "locatarios") {
      $("#tituloVista").text(datos.locatarios.titulo);
      let cardsHtml = '<div class="tarjetas-locatarios">';
      datos.locatarios.locales.forEach((loc) => {
        cardsHtml += `
          <article class="tarjeta-local" data-info="${loc.nombre} | Horario: ${loc.horario} | Menú: ${loc.menu}">
            <h3>${loc.nombre}</h3>
            <p><strong>Experiencia:</strong> ${loc.experiencia}</p>
            <p><strong>Calificación:</strong> ${loc.calificacion}</p>
            <p><strong>Horario:</strong> ${loc.horario}</p>
            <p><strong>Reseña:</strong> ${loc.resena}</p>
            <p><strong>Menú:</strong> ${loc.menu}</p>
          </article>
        `;
      });
      cardsHtml += "</div>";
      $area.html(cardsHtml + '<div id="detalleBox" class="detalle">Pasa el cursor o haz clic en un locatario.</div>').fadeIn(200);
    }
  }

  function construirTabla(encabezados, filas) {
    let html = '<table class="tabla"><thead><tr>';
    encabezados.forEach((col) => {
      html += `<th>${col}</th>`;
    });
    html += "</tr></thead><tbody>";

    filas.forEach((fila) => {
      html += "<tr>";
      fila.forEach((celda) => {
        html += `<td>${celda}</td>`;
      });
      html += "</tr>";
    });

    html += "</tbody></table>";
    return html;
  }

  // Eventos de mouse
  $(".btn-vista").on("click", function () {
    $(".btn-vista").removeClass("activa");
    $(this).addClass("activa");
    cargarVista($(this).data("vista"));
  });

  $(".btn-vista").hover(
    function () { $(this).addClass("hover-activo"); },
    function () { $(this).removeClass("hover-activo"); }
  );

  $("#areaPrincipal").on("mouseenter", ".barra-item", function () {
    $(this).addClass("hover-barra");
    $("#detalleBox").text($(this).data("detalle"));
  });

  $("#areaPrincipal").on("mouseleave", ".barra-item", function () {
    $(this).removeClass("hover-barra");
  });

  $("#areaPrincipal").on("click", ".barra-item", function () {
    $(".barra-item").removeClass("seleccionada");
    $(this).addClass("seleccionada");
    $("#detalleBox").hide().text($(this).data("detalle")).fadeIn(150);
  });

  $("#areaPrincipal").on("mouseenter", ".tabla tbody tr", function () {
    $(this).addClass("hover-fila");
  });

  $("#areaPrincipal").on("mouseleave", ".tabla tbody tr", function () {
    $(this).removeClass("hover-fila");
  });

  $("#areaPrincipal").on("click", ".tabla tbody tr", function () {
    const texto = $(this).children("td").map(function () { return $(this).text(); }).get().join(" - ");
    $("#detalleBox").hide().text("Registro: " + texto).fadeIn(150);
  });

  $("#areaPrincipal").on("mouseenter", ".tarjeta-local", function () {
    $(this).addClass("hover-local");
  });

  $("#areaPrincipal").on("mouseleave", ".tarjeta-local", function () {
    $(this).removeClass("hover-local");
  });

  $("#areaPrincipal").on("click", ".tarjeta-local", function () {
    $("#detalleBox").hide().text($(this).data("info")).fadeIn(150);
  });

  // Efecto de jQuery
  $("#btnInfo").on("click", function () {
    $("#avisoPanel").slideToggle(200);
  });

  // Eventos de teclado
  $(document).on("keydown", function (e) {
    if (e.key === "/" && !$(e.target).is("input")) {
      e.preventDefault();
      $("#buscador").focus();
    } else if (e.key === "Escape") {
      $("#buscador").val("").trigger("keyup").blur();
    }
  });

  $("#buscador").on("keydown", function (e) {
    if (e.key === " " && $(this).val().length === 0) {
      e.preventDefault();
    }
  });

  $("#buscador").on("keyup", function () {
    const filtro = $(this).val().toLowerCase().trim();

    if (vistaActual === "ventas") {
      const filtradas = datos.ventas.filas.filter((f) => f.join(" ").toLowerCase().includes(filtro));
      $(".tabla").replaceWith(construirTabla(["Locatario", "Horario", "Ventas", "Resumen"], filtradas));
    } else if (vistaActual === "inventario") {
      const filtradas = datos.inventario.filas.filter((f) => f.join(" ").toLowerCase().includes(filtro));
      $(".tabla").replaceWith(construirTabla(["Receta", "Ingredientes / Insumos", "Estado"], filtradas));
    } else if (vistaActual === "locatarios") {
      $(".tarjeta-local").each(function () {
        const coincide = $(this).text().toLowerCase().includes(filtro);
        $(this).toggle(coincide);
      });
    }
  });

  cargarVista("ventas");
});