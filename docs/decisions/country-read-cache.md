# ADR-39 · Lecturas de la consola del país sin caché

**Estado:** propuesta del 22-12-2026 de [TASK-1506](https://github.com/developer-implementos/pos-platform/issues/1506), sin aceptar. Es la decisión sobre la caché de lectura que pide [F03-04](/guide/roadmap/phase-03/#work-f03-04). No acredita capacidad del piloto, un objetivo de latencia, homologación ni aceptación.

**Decisión:** `country-api` responde las lecturas de la [consola de operaciones](operations-console.md) desde PostgreSQL, sin una caché.

- Las dos lecturas lentas se corrigen en su causa: una sentencia que recorre el trabajo de todo el día y una respuesta demasiado grande.
- Si se cumple alguna de las [señales de abajo](#cuándo-se-vuelve-a-evaluar), se mide otra vez y se vuelve a decidir.
- Una caché que se adopte entonces cumple el [contrato de caché de país](../c4-arquitectura-propuesta.md#caché-de-país-opcional).

## Qué resuelve

La arquitectura deja la caché de país como opcional y pide, antes de adoptarla, una lectura y un beneficio medidos. Nadie había medido las lecturas de la consola con el volumen de una red de sucursales, y no estaba escrito por qué no hay una caché.

## Qué se midió

El escenario `country-console-reads` de `tools/load` pide todas las lecturas de la consola a `country-api` construido, por HTTPS, con el país en reposo y con el país recibiendo y aplicando ventas ([informe](https://github.com/developer-implementos/pos-platform/blob/c9843098b4140314a2ee2a5db80abbb489340a8c/tools/load/reports/2026-12-23-country-api-console-reads-90e893b.md)).

**El volumen es un supuesto, porque negocio no aprobó uno:** 40 sucursales, 5 cajas por sucursal, 40 ventas y un error por caja y día, y 30 días. Son 8 000 ventas diarias, 257 760 eventos recibidos y 6 000 errores de los equipos. El equipo es una estación de trabajo, sin los límites de CPU y memoria de QA.

| Lectura, con el país en reposo | p50 | p95 | Autorizar | Consultar | Responder | Qué pesa |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Tablero, refresco automático | 34 ms | 61 ms | 62 % | 26 % | 12 % | Leer la sesión y confirmar la auditoría |
| Otras 18 lecturas | 13–41 ms | 44–102 ms | 66–94 % | 0–25 % | 1–12 % | Lo mismo |
| Salud de sincronización | 105 ms | 182 ms | 22 % | 72 % | 7 % | Una sentencia que recorre el trabajo aplicado en 24 horas |
| Equipos y errores | 367 ms | 620 ms | 15 % | 25 % | 60 % | Una respuesta de 4,5 MB |

La salud de una sola sucursal y la que ve soporte tienen la misma causa que la del país: p50 de 60 y 64 ms.

El reparto sale de una pasada aparte, con cada sentencia instrumentada. Se comparó en cinco corridas, y sólo la última está versionada:

- **Salud de sincronización:** se mantuvo en las cinco. Consultar fue entre el 71 y el 75 %.
- **Refresco del tablero:** en las cuatro de 8 000 ventas diarias, autorizar fue siempre lo que más tardó, entre el 45 y el 62 %, y consultar, entre el 26 y el 39 %.
- **Equipos y errores:** cambia con la cantidad de errores. Responder fue entre el 57 y el 62 % con 6 000 errores, y entre el 45 y el 47 % con 1 000 o menos.

La parte de autorizar también cambia con el disco del equipo: lo que más se vio esperar a la base fue a que la auditoría quedara escrita.

**El error por caja y día decide si «Equipos y errores» es lenta.** Con 800 errores en vez de 6 000, la respuesta pesó 0,84 MB en vez de 4,5 y tardó entre 51 y 60 ms en la mediana en vez de 367.

**Con 24 000 ventas diarias la conclusión es la misma.** Lo probó una corrida corta, con 10 cajas por sucursal y 60 ventas por caja. El refresco tuvo un p50 de 28 ms y un p95 de 37 ms: consultar fue el 38 % y autorizar, el 35 %. Esa corrida tuvo sólo 2 días de historial y 20 rondas, y no está versionada. No dice cuánto tardan las lecturas con ese volumen y 30 días de historial.

**Recibir y aplicar ventas no cambia estas conclusiones.** Mientras el país recibía 40 por segundo, el volumen de un día en 200 segundos, ninguna lectura se distinguió del ruido de la corrida. En dos corridas anteriores lo superaron tres y cuatro lecturas rápidas, distintas en cada una y por menos de 2,5 ms en la mediana.

**La salud de sincronización crece con las ventas del día**, porque recorre lo aplicado en 24 horas. Una sola corrida no separa ese crecimiento del ruido del equipo: mientras se medía, lo aplicado pasó de 8 200 a 14 130 trabajos y la mediana no subió; en una corrida anterior, con 15 630, subió de 116 a 160 ms.

## Por qué no una caché

- **Ahorraría poco.** La autorización se comprueba antes de leer, también con caché. En 20 de las 23 lecturas medidas por partes, eso tarda más que consultar. En el refresco del tablero, una caché evitaría como mucho el 26 % de consultar, unos 9 ms de 34, y agregaría un viaje a otro servidor. En la corrida donde consultar pesó más, serían 15 ms de 38. Con un disco más rápido subiría el porcentaje, no esos milisegundos.
- **Casi nada se repite.** Sólo el tablero se refresca sin que nadie lo pida, una vez por minuto en cada consola visible. Las demás lecturas las pide una persona. Con un vencimiento menor que ese minuto, una caché sólo acierta si dos personas del mismo ámbito piden lo mismo casi a la vez.
- **Las dos lentas tienen otra causa.** La salud une cada trabajo aplicado en 24 horas con su evento, sólo para saber de qué flujo es ([#1622](https://github.com/developer-implementos/pos-platform/issues/1622)). Equipos y errores responde hasta 200 errores de cada sucursal en una sola respuesta ([#1623](https://github.com/developer-implementos/pos-platform/issues/1623)). Una caché escondería las dos causas, y la primera persona esperaría igual.
- **La segunda también demora las entregas.** Armar esa respuesta retiene el proceso 121 ms. Una entrega que coincide con ella tarda 162 ms en la mediana; todas, 63 ms.
- **Tiene un costo de operación.** El [ADR-18](job-processing.md) pide para la caché otra instancia de Redis, separada de la de trabajos. Su [contrato](../c4-arquitectura-propuesta.md#caché-de-país-opcional) suma claves por ámbito y versión, vencimiento, invalidación después del commit y una vuelta limitada a PostgreSQL.

## Cuándo se vuelve a evaluar

Basta con que se cumpla una señal. Los números marcan cuándo dejan de valer estas razones. No son objetivos de latencia, que siguen sin aprobarse.

Los tiempos se comparan en el mismo escenario y con la CPU del equipo bajo el 60 %, que el informe registra. En otra corrida, con menos historial pero el equipo al 96 %, el refresco pasó de 200 ms de p95: ahí pesaba el equipo, no la lectura.

| Señal | Medido | Se vuelve a evaluar | Cómo se mide |
| --- | --- | --- | --- |
| Refresco del tablero, con el país en reposo | p95 de 61 ms, con 12 % de CPU | Más de 200 ms de p95 | Con el escenario |
| Volumen que negocio apruebe o que la red alcance | 40 sucursales y 8 000 ventas diarias, supuestas | Más de 120 sucursales o de 24 000 ventas diarias | Sucursales activas del maestro y ventas que el país recibe en un día |
| Historial que guarda el país | 257 760 eventos, de 30 días | Más de 800 000 eventos | Filas de `sync.country_inbox` |
| Una lectura lenta, ya corregida su causa | Hoy, 182 y 620 ms de p95 | Más de 500 ms de p95 | Con el escenario |
| Consolas abiertas a la vez | 5 refrescos simultáneos, p50 de 67 ms | Más de 100, que son 1,7 refrescos por segundo | Sesiones con un `board.refresh` en el último minuto, en la auditoría de la consola |
| Lecturas que se repiten solas | El tablero, cada 60 s | Otra lectura que la consola repita sola, o un consumidor que no sea una persona en la consola | Se revisa al cambiar la consola o el contrato |

De dónde salen:

- **Refresco, volumen e historial:** unas tres veces lo medido.
- **Los 500 ms:** algo menos de lo que tarda hoy la más lenta. Si después de corregir su causa una lectura sigue ahí, la causa era otra.
- **Las 100 consolas:** con 5 a la vez, este equipo respondió unos 75 refrescos por segundo, así que 100 consolas usarían cerca del 2 %. El margen es amplio porque QA tiene menos CPU y no se midió.

Con una señal cumplida se corre el mismo escenario con los números nuevos. Acepta hasta 500 sucursales, 20 cajas por sucursal, 97 ventas por caja y día, 180 días y 200 personas. Todas las personas piden el refresco a la vez, que es más exigente que repartirlo en un minuto. Se adopta una caché sólo si lo que pesa es consultar, la lectura se repite y su contrato admite un dato de hace unos segundos.

## Límites

- El volumen es supuesto y la medición es de una estación de trabajo que comparten varias tareas. No acredita el piloto.
- QA limita la CPU y la memoria de `country-api`, y no se probó con esos límites. En la medición, sin ellos, el proceso llegó a 604 MiB.
- El historial medido es de 30 días. El país no borra lo recibido, así que sigue creciendo. Ninguna corrida midió su efecto por separado.
- Antes de medir se compactó la tabla del trabajo del país. En operación nadie lo hace y la tabla ocupa más.
- No se probó una caché: su ahorro máximo sale de las partes de cada lectura.

## Relación con otras decisiones

- **[ADR-18](job-processing.md).** Redis sigue siendo la tecnología de los trabajos en segundo plano. Esta decisión no cambia ese uso, y ese Redis no guarda lecturas.
- **[ADR-33](operations-console.md).** La consola sigue leyendo sólo de `country-api`, con el ámbito que sale de la sesión.
- **[Caché de país opcional](../c4-arquitectura-propuesta.md#caché-de-país-opcional).** Sigue siendo el contrato de cualquier caché futura. Esta decisión registra por qué hoy no se adopta.

## Verificación

- **La medición se repite con un comando:** `node tools/load/load.mjs --scenario tools/load/scenarios/country-console-reads.json`, con `country-api` y `erp-worker` construidos y un PostgreSQL de pruebas en el mismo equipo.
- **Ninguna lectura queda fuera:** una prueba del arnés recorre los contratos de todos los contextos del backend y falla si declaran una lectura de la consola que el escenario no mide.
- **El informe versionado** lleva su revisión, su equipo, el plan de cada sentencia que recorre filas de más y lo que esperó cada proceso.
