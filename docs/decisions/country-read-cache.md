# ADR-39 · Lecturas de la consola del país sin caché

**Estado:** propuesta del 22-12-2026 de [TASK-1506](https://github.com/developer-implementos/pos-platform/issues/1506), sin aceptar. Se volvió a medir el 25-12-2026, con las dos lecturas lentas ya corregidas. Es la decisión sobre la caché de lectura que pide [F03-04](/guide/roadmap/phase-03/#work-f03-04). No acredita capacidad del piloto, un objetivo de latencia, homologación ni aceptación.

**Decisión:** `country-api` responde las lecturas de la [consola de operaciones](operations-console.md) desde PostgreSQL, sin una caché.

- Las dos lecturas lentas se corrigieron en su causa: una sentencia que recorría el trabajo de todo el día y una respuesta demasiado grande.
- Si se cumple alguna de las [señales de abajo](#cuándo-se-vuelve-a-evaluar), se mide otra vez y se vuelve a decidir.
- Una caché que se adopte entonces cumple el [contrato de caché de país](../c4-arquitectura-propuesta.md#caché-de-país-opcional).

## Qué resuelve

La arquitectura deja la caché de país como opcional y pide, antes de adoptarla, una lectura y un beneficio medidos. Nadie había medido las lecturas de la consola con el volumen de una red de sucursales, y no estaba escrito por qué no hay una caché.

## Qué se midió

El escenario `country-console-reads` de `tools/load` pide todas las lecturas de la consola a `country-api` construido, por HTTPS, con el país en reposo y con el país recibiendo y aplicando ventas ([informe del 25-12-2026](https://github.com/developer-implementos/pos-platform/blob/85828d83ba2878b5fd30f6ef7bcf288884d5db85/tools/load/reports/2026-12-25-country-api-console-reads-0b0d0f3.md)). Se corrió también con la CPU, la memoria y las conexiones que `country-api` tiene en QA ([informe](https://github.com/developer-implementos/pos-platform/blob/85828d83ba2878b5fd30f6ef7bcf288884d5db85/tools/load/reports/2026-12-25-country-api-console-reads-qa-limits-0b0d0f3.md)).

**El volumen es un supuesto, porque negocio no aprobó uno:** 40 sucursales, 5 cajas por sucursal, 40 ventas y un error por caja y día, y 30 días. Son 8 000 ventas diarias, 257 760 eventos recibidos y 6 000 errores de los equipos. El equipo es una estación de trabajo.

| Lectura, con el país en reposo | p50 | p95 | Autorizar | Consultar | Responder |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tablero, refresco automático | 17 ms | 20 ms | 45 % | 36 % | 19 % |
| Otras 22 lecturas | 6–23 ms | 8–28 ms | 40–86 % | 0–51 % | 4–25 % |
| Salud de sincronización | 27 ms | 36 ms | 41 % | 42 % | 17 % |
| Equipos y errores | 28 ms | 33 ms | 33 % | 35 % | 32 % |

El reparto sale de una pasada aparte, con cada sentencia instrumentada. La parte de autorizar cambia con el disco del equipo: espera a que la auditoría quede escrita. En las ocho corridas de diciembre con este volumen, el refresco del tablero gastó entre el 40 y el 62 % en autorizar y entre el 26 y el 39 % en consultar.

### Qué cambió al corregir las dos lentas

Las dos versiones se midieron en el mismo equipo y la misma noche. La medición del 22-12-2026 no sirve de «antes»: ese día también tardaba el doble el refresco del tablero, que nadie cambió.

| Con el país en reposo, p50 / p95 | Antes | Ahora | Antes, límites de QA | Ahora, límites de QA |
| --- | ---: | ---: | ---: | ---: |
| Equipos y errores | 197 / 261 ms | 28 / 33 ms | 312 / 613 ms | 33 / 80 ms |
| Salud de sincronización | 57 / 79 ms | 27 / 36 ms | 58 / 136 ms | 31 / 47 ms |
| Tablero, refresco automático | 18 / 25 ms | 17 / 20 ms | 19 / 29 ms | 19 / 31 ms |

- **Salud de sincronización** unía cada trabajo aplicado en 24 horas con su evento, sólo para saber de qué flujo es ([#1622](https://github.com/developer-implementos/pos-platform/issues/1622)). Ahora la base cuenta lo aplicado por cuarto de hora y la lectura suma esos contadores: ya no recorre lo aplicado en el día.
- **Equipos y errores** respondía hasta 200 errores de cada sucursal en una sola respuesta de 4,5 MB ([#1623](https://github.com/developer-implementos/pos-platform/issues/1623)). Ahora trae 200 en total, repartidos entre las sucursales, y la consola pide el resto por páginas.
- **Ya no demora las entregas.** Con los límites de QA, una entrega que coincidía con ella tardaba 211 ms en la mediana y 464 en el p95. Ahora tarda 31 y 126, y todas las entregas juntas, 29 y 149.

**Recibir y aplicar ventas no cambia estas conclusiones.** Mientras el país recibía 40 por segundo, el volumen de un día en 200 segundos, ninguna lectura se distinguió del ruido de la corrida. Tampoco con los límites de QA.

**Con 24 000 ventas diarias la conclusión fue la misma,** antes de las correcciones. Lo probó una corrida corta, con 10 cajas por sucursal y 60 ventas por caja. El refresco tuvo un p50 de 28 ms y un p95 de 37 ms: consultar fue el 38 % y autorizar, el 35 %. Esa corrida tuvo sólo 2 días de historial y 20 rondas, y no está versionada. No dice cuánto tardan las lecturas con ese volumen y 30 días de historial.

## Por qué no una caché

- **Ahorraría poco.** La autorización se comprueba antes de leer, también con caché. En 21 de las 25 lecturas medidas por partes, eso tarda más que consultar. En el refresco del tablero, una caché evitaría como mucho el 36 % de consultar, unos 6 ms de 17, y agregaría un viaje a otro servidor.
- **Casi nada se repite.** Sólo el tablero se refresca sin que nadie lo pida, una vez por minuto en cada consola visible. Las demás lecturas las pide una persona. Con un vencimiento menor que ese minuto, una caché sólo acierta si dos personas del mismo ámbito piden lo mismo casi a la vez.
- **Las dos lentas tenían otra causa.** Una caché la habría escondido, y la primera persona habría esperado igual. Corregidas, tardan casi lo mismo que las demás.
- **Tiene un costo de operación.** El [ADR-18](job-processing.md) pide para la caché otra instancia de Redis, separada de la de trabajos. Su [contrato](../c4-arquitectura-propuesta.md#caché-de-país-opcional) suma claves por ámbito y versión, vencimiento, invalidación después del commit y una vuelta limitada a PostgreSQL.

## Cuándo se vuelve a evaluar

Basta con que se cumpla una señal. Los números marcan cuándo dejan de valer estas razones. No son objetivos de latencia, que siguen sin aprobarse.

Los tiempos se comparan en el mismo escenario y con la CPU del equipo bajo el 60 %, que el informe registra. En otra corrida, con menos historial pero el equipo al 96 %, el refresco pasó de 200 ms de p95: ahí pesaba el equipo, no la lectura.

| Señal | Medido | Se vuelve a evaluar | Cómo se mide |
| --- | --- | --- | --- |
| Refresco del tablero, con el país en reposo | p95 de 20 ms; 31 con los límites de QA | Más de 200 ms de p95 | Con el escenario |
| Volumen que negocio apruebe o que la red alcance | 40 sucursales y 8 000 ventas diarias, supuestas | Más de 120 sucursales o de 24 000 ventas diarias | Sucursales activas del maestro y ventas que el país recibe en un día |
| Historial que guarda el país | 257 760 eventos, de 30 días | Más de 800 000 eventos | Filas de `sync.country_inbox` |
| Una lectura lenta, ya corregida su causa | «Equipos y errores», p95 de 33 ms, y la salud, 36; con los límites de QA, 80 y 47 | Más de 500 ms de p95 | Con el escenario |
| Consolas abiertas a la vez | 5 refrescos simultáneos, p50 de 34 ms; 43 con los límites de QA | Más de 100, que son 1,7 refrescos por segundo | Sesiones con un `board.refresh` en el último minuto, en la auditoría de la consola |
| Lecturas que se repiten solas | El tablero, cada 60 s | Otra lectura que la consola repita sola, o un consumidor que no sea una persona en la consola | Se revisa al cambiar la consola o el contrato |

De dónde salen:

- **Refresco, volumen e historial:** unas tres veces lo que se midió el 22-12-2026.
- **Los 500 ms:** algo menos de lo que tardaba la más lenta antes de corregirla. Si una lectura llega ahí, su causa no es ninguna de las dos que se corrigieron.
- **Las 100 consolas:** con los límites de QA y 5 a la vez, `country-api` respondió unos 116 refrescos por segundo, así que 100 consolas usarían cerca del 1,5 %. El margen es amplio porque PostgreSQL corrió sin los límites que tiene en QA.

Con una señal cumplida se corre el mismo escenario con los números nuevos. Acepta hasta 500 sucursales, 20 cajas por sucursal, 97 ventas por caja y día, 180 días y 200 personas. Todas las personas piden el refresco a la vez, que es más exigente que repartirlo en un minuto. Se adopta una caché sólo si lo que pesa es consultar, la lectura se repite y su contrato admite un dato de hace unos segundos.

## Límites

- El volumen es supuesto y la medición es de una estación de trabajo que comparten varias tareas. No acredita el piloto.
- Los límites de QA se aplicaron sólo a `country-api`. PostgreSQL y el proceso que aplica las ventas corrieron sin los suyos, así que la medición no reproduce el servidor completo.
- El historial medido es de 30 días. El país no borra lo recibido, así que sigue creciendo. Ninguna corrida midió su efecto por separado.
- Antes de medir se compactó la tabla del trabajo del país. En operación nadie lo hace y la tabla ocupa más.
- No se probó una caché: su ahorro máximo sale de las partes de cada lectura.

## Relación con otras decisiones

- **[ADR-18](job-processing.md).** Redis sigue siendo la tecnología de los trabajos en segundo plano. Esta decisión no cambia ese uso, y ese Redis no guarda lecturas.
- **[ADR-33](operations-console.md).** La consola sigue leyendo sólo de `country-api`, con el ámbito que sale de la sesión.
- **[Caché de país opcional](../c4-arquitectura-propuesta.md#caché-de-país-opcional).** Sigue siendo el contrato de cualquier caché futura. Esta decisión registra por qué hoy no se adopta.

## Verificación

- **La medición se repite con un comando:** `node tools/load/load.mjs --scenario tools/load/scenarios/country-console-reads.json`, con `country-api` y `erp-worker` construidos y un PostgreSQL de pruebas en el mismo equipo. `country-console-reads-qa-limits.json`, en la misma carpeta, es el de los límites de QA y necesita Linux.
- **Ninguna lectura queda fuera:** una prueba del arnés recorre los contratos de todos los contextos del backend y falla si declaran una lectura de la consola que el escenario no mide.
- **El informe versionado** lleva su revisión, su equipo, el plan de cada sentencia que recorre filas de más y lo que esperó cada proceso.
