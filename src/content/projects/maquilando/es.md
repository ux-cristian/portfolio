---
order: 2
title: Maquilando, la operación de una planta de café en el celular
category: Diseño de producto · App web
description: Diseño de una app por roles para que una planta de maquila de café registre cada lote, del ingreso a la tostión, con la menor cantidad de texto posible. En validación con el cliente.
cover: ./maquilando_cover.webp
client: Planta de maquila de café
date: 2026 · en curso
status: En validación con el cliente
context: "Una **planta de maquila** recibe a diario el café de caficultores y marcas pequeñas, y lo **trilla, tuesta, muele y empaca** como cada cliente lo pide. Cada ingreso trae muchos datos: presentación del café, variedad, humedad, tipo de tostión, molienda y empaques, a veces con varias combinaciones en un mismo lote."
challenge: "Llevar esa operación a un **software web que se usa sobre todo en el celular**, donde cada etapa (ingreso, trilla, tostión, molienda y empaque) la registra **una persona distinta** y los **roles se intercambian**: quien tuesta hoy puede encargarse de la trilla mañana. Todo sin que el sistema se vuelva una pila de formularios."
role: "Como **Diseñador UX**, revisé la experiencia de la app, definí cómo se reparte el flujo por roles y propuse interfaces con **la menor cantidad de texto posible** para que se puedan usar de pie, en la planta."
solution: "Una **app por roles y por etapas**: cada lote recibe un **número automático** con la fecha y un consecutivo, avanza de etapa en etapa y el sistema hace las cuentas por el operario, como el **estimado de libras** que recibirá el cliente según la presentación del café y el **número de tandas** de tostión según la capacidad de la máquina."
process:
  - title: Entender la operación
    media:
      type: image
      src: ./maquilando_1.webp
    description: "Empezamos por lo que la planta recibe cada día y lo que entrega al cliente. Con eso dividimos el producto en fases: la **primera**, registrar el ingreso de cada lote y generar el ticket para el cliente y para la planta; la **segunda**, la trilla y la tostión."
  - title: Una app por roles, con poco texto
    media:
      type: image
      src: ./maquilando_2.webp
    description: |-
      Como cada etapa la hace alguien diferente, cada rol ve solo lo que necesita para su tarea. Para que la app se entienda de un vistazo:

      - **Seleccionar en lugar de escribir:** variedades, tostión, molienda y empaques se eligen de listas, y se pueden agregar variedades nuevas en el día.
      - **Totales siempre visibles** mientras se registra un ingreso.
      - **Valores por defecto** donde la planta siempre decide lo mismo, como enviar el excedente a molido.
  - title: Que el sistema haga las cuentas
    media:
      type: image
      src: ./maquilando_3.webp
    description: |-
      Varias decisiones que hoy dependen del operario las asume la app:

      - El **estimado de libras procesadas**, que descuenta las mermas de trilla y tostión según la presentación del café.
      - El **número de tandas** de tostión cuando el café supera la capacidad de la máquina, divididas en partes iguales.
      - La **trazabilidad** de cada lote: quién registró cada paso, la fecha y la hora. Un paso terminado **no se puede regresar**.
  - title: Validación con el cliente
    media:
      type: image
      src: ./maquilando_4.webp
    description: |-
      Hoy estamos revisando la propuesta con la planta. De esas sesiones ya salieron ajustes y preguntas abiertas:

      - Aclarar en la firma del cliente que el peso a entregar es **un estimado**.
      - **Compartir el ticket** en lugar de imprimirlo cuando el cliente no está para firmar.
      - Definir qué pasa al **duplicar los parámetros** de un café a otro, con empaques de pesos diferentes y cuándo un cliente tiene **prioridad**.
nextSteps:
  - "**Desarrollo** de la primera versión con los ajustes que deje la validación."
  - "**Pruebas con usuarios de la planta**: las personas de ingreso, trilla y tostión usando la app en su día a día."
  - "**Iteraciones** con lo que salga de esas pruebas, y después inventario y facturación, con una factura por lote."
learnings:
  - Cuando cada etapa la hace una persona distinta, **diseñar por rol** simplifica más que diseñar por pantalla.
  - Las **preguntas abiertas son parte del entregable**. Llevarlas a la validación evita construir sobre supuestos.
---
