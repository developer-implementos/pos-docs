# ADR-27 · Proyección de clientes separada de la publicación comercial

**Estado:** decisión del 19-11-2026, implementada en [TASK-431](https://github.com/developer-implementos/pos-platform/issues/431) e integrada en `main` el 19-11-2026 con [pos-platform#440](https://github.com/developer-implementos/pos-platform/pull/440) ([`3561274`](https://github.com/developer-implementos/pos-platform/commit/3561274a)), después de la del [ADR-26](price-book-rows.md). El responsable del producto delegó la elección del formato en la recomendación medida. Desde [TASK-1524](https://github.com/developer-implementos/pos-platform/issues/1524) la venta ya no espera a que los clientes se escriban, y desde [TASK-1617](https://github.com/developer-implementos/pos-platform/issues/1617) un RUT puede pasar de un cliente a otro. [TASK-1528](https://github.com/developer-implementos/pos-platform/issues/1528) bajó los topes de las transacciones que detienen la venta. No acredita una carga en QA, homologación ni aceptación.

**Decisión:** con el volumen de una sucursal real, los clientes dejan de viajar dentro de la publicación comercial:

- **`commercial-publication-v2`** trae catálogo, precios y disponibilidad. Se activa de forma atómica, como v1.
- **`customer-projection-v1`** es un archivo de texto con una línea por cliente, que la sucursal lee línea a línea y aplica por porciones. Cada cliente cambia entero y el puntero de la proyección avanza al terminar.

Los topes de la publicación comercial suben a 90 000 productos, 180 000 precios y 180 000 disponibilidades, y los de la proyección a 400 000 clientes.

## Qué resuelve

La sucursal de QA del legacy tiene del orden de 60 000 productos y 250 000 clientes, frente a topes de 10 000 productos y 100 000 clientes. Con publicaciones sintéticas de ese volumen y PostgreSQL y el comando limitados a 1 CPU, como en el ambiente de QA:

- **Una publicación con todo**, de 154,9 MiB, necesitó 1,77 GB de memoria, y su activación llegó a 30,1 s y falló por el presupuesto de 30 s por transacción.
- **Separada en dos**, el catálogo activó en 8,8–12,8 s y los clientes en 15,6–16,8 s.

Se consideró también separar la publicación en un manifiesto con partes. Acotaba la memoria, pero mantenía una sola transacción para catálogo y clientes, que ya no cabe en el presupuesto con el volumen real.

## Por qué los clientes se aplican por porciones

Los clientes ya son una proyección con versión y secuencia propias: nunca se borran y cambian solo con una versión mayor. Aplicarlos por porciones mantiene esa semántica:

- cada cliente cambia entero;
- el puntero de la proyección se mueve en la última transacción, y solo hacia adelante;
- una carga interrumpida se reanuda desde la primera porción sin aplicar.

### Qué espera la venta

El archivo trae a todos los clientes del país, y casi ninguno cambió desde el anterior. El importador compara las porciones con los clientes vigentes sin detener ninguna venta y escribe solo los nuevos y los que traen una versión mayor, hasta 5 000 por transacción. Pide el bloqueo que comparte con la venta al final de esa transacción, con las filas ya escritas. Por eso la venta espera a que el cambio se haga visible, no a que los clientes se comparen o se escriban:

- un archivo sin cambios la detiene una vez, para mover el puntero;
- uno con hasta 4 000 cambios, también una vez;
- uno que cambia a todos, una vez por cada 5 000 clientes.

Antes de pedir el bloqueo, lo escrito llega al disco. Al confirmar, la venta no espera a que un disco lento guarde miles de filas.

Una caja puede registrar una solicitud de cambio de un cliente mientras el importador escribe. El importador lo comprueba antes de confirmar: si llegó una, deshace lo escrito y repite hasta 750 de esos clientes con la venta detenida desde el principio, para que otra solicitud no los deshaga de nuevo. Así la carga termina aunque las cajas registren solicitudes sin pausa. El cliente de cada solicitud conserva su versión hasta que el país la responda.

### Un RUT que pasa de un cliente a otro

El RUT y el código de origen pertenecen a un solo cliente. Cuando el archivo los pasa de un cliente a otro, el importador publica primero y juntos a los clientes del intercambio, aunque estén en porciones distintas. Una venta nunca encuentra ese RUT en dos clientes ni en ninguno, y espera a que se escriban: hasta 500 clientes por transacción, o hasta 2 500 si dependen entre sí.

Si su dueño actual no lo cede, porque tiene una solicitud pendiente o cambió después de la validación, quien lo recibe conserva su versión hasta el archivo siguiente. Lo mismo pasa cuando más de 2 500 clientes dependen entre sí: hay que mover sus claves en dos archivos, el primero con valores libres. El recibo cuenta a esos clientes y los demás se aplican.

Hasta TASK-1528 estos topes eran 1 000 y 5 000. Desde entonces el directorio tiene dos índices para buscar por nombre o documento, y escribir cada cliente cuesta entre dos y cuatro veces más.

Antes de escribir nada, el archivo se comprueba entero: esquema, forma canónica, hash, sucursal, reglas de cada cliente y unicidad. Antes de aplicar, se valida contra la proyección activa (secuencia, regresión y conflictos). Un archivo inválido o rechazado no cambia ningún cliente.

## Convivencia y orden de carga

v1 se sigue aceptando con sus topes actuales mientras lo usen las pruebas, el ambiente local y el recorrido de cobro. El extractor del legacy, todavía sin código, produce directamente v2 y la proyección de clientes. Se cargan primero los clientes y después la publicación comercial, para que la cobertura de precios del [ADR-26](price-book-rows.md) se compruebe contra las clases de cliente ya cargadas. Una decisión posterior retira v1.

## Resultado medido

Mismas condiciones, a 1 CPU y en dos rondas:

| Carga | Archivo | Memoria máxima | Tiempo total | Espera máxima de los lectores |
| --- | --- | --- | --- | --- |
| Clientes, 250 000 | 72,3 MiB | 0,29–0,33 GB | 52–66 s | 0,46–0,61 s |
| Clientes, 400 000 (tope) | 115,8 MiB | 0,31–0,32 GB | 85–107 s | 0,38–0,51 s |
| Catálogo v2 con el volumen real | 56,7 MiB | 0,86 GB | 27–34 s | 0,04–0,06 s |
| Catálogo v2 en sus topes | 105 MiB | 1,29 GB | 41–47 s, con 15–23 s de activación | 0,03–0,06 s |

Ninguna venta falló durante las cargas. Después, la configuración efectiva tarda 31–32 ms y una cotización 66–69 ms. El contenedor del comando en QA pasa a 2 GiB, con un heap de 1 536 MiB.

## Límites

- La publicación comercial sigue siendo un documento entero en memoria: 11 a 13 veces el tamaño del archivo.
- En sus topes, la activación del catálogo usa hasta el 76 % del presupuesto en una estación de trabajo. El servidor de QA tiene un CPU más lento, no medido. La siguiente palanca es acortar la activación o, con medición en ese hardware, darle un presupuesto propio al comando.
- Lo medido son cargas sintéticas en una estación de trabajo, no una carga en QA.

## Verificación

Pruebas de integración del producto contra PostgreSQL real. Comprueban que:

- una publicación v2 se activa sin tocar la proyección de clientes;
- un archivo de clientes adulterado, con duplicados, no canónico o de otra sucursal se rechaza sin escribir nada;
- la proyección se aplica por porciones, recupera su recibo y se reanuda tras una interrupción;
- la venta no espera mientras los clientes se comparan o se escriben;
- un RUT que pasa de un cliente a otro cambia en los dos a la vez;
- una secuencia vieja se rechaza sin cambiar clientes;
- el staging no es legible por el rol de ejecución.

Siguen en verde las pruebas de TASK-404 y del ADR-26.
