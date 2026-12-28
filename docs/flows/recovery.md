# Recuperar una operación o instalación

La recuperación depende de qué se perdió. Una respuesta HTTP ausente, un resultado externo incierto y una base restaurada requieren acciones distintas. La [revisión de resiliencia](/guide/operations/resilience/) concentra las invariantes, el tratamiento de datos y los escenarios de fallo.

## Elegir el recorrido

| Situación | Punto de consulta |
| --- | --- |
| Necesito entender qué ocurrió en una operación | [Historial de evidencia por operación](/guide/implementation/phase-2/#historial-de-evidencia-por-operación): estados independientes y registros persistidos |
| Debo asignar seguimiento o documentar una conclusión | [Expediente operativo](/guide/implementation/phase-2/#autoridad-del-seguimiento-de-excepciones): responsable, evidencia y cierre sin modificar estados financieros |
| Necesito encontrar las operaciones con efectos sin resolver | [Bandeja de efectos sin resolver](/guide/implementation/phase-2/#bandeja-de-efectos-sin-resolver): pagos, compensaciones, documentos e impresiones pendientes, con cobertura por permiso y sin ejecutar acciones |
| Se perdió la respuesta al confirmar | [Recuperar el comando original](/guide/implementation/phase-1/#resolver-un-resultado-incierto) |
| Hay cobro confirmado y venta pendiente | [Recuperación comercial y compensación explícita](/guide/implementation/phase-2/#recuperación-de-venta-y-compensación-explícita) |
| Se desconoce si hubo cobro externo | [Pago incierto](payments.md): conservar identidad, destino y reserva |
| Se perdió la respuesta de un cobro con tarjeta en la caja | [Cobro con tarjeta](/guide/implementation/phase-2/#cobro-con-tarjeta-desde-la-caja-conectada): recuperar la misma solicitud; un resultado incierto bloquea otro cobro con tarjeta |
| Se perdió la respuesta al cerrar el lote del terminal | [Cierre del lote](/guide/implementation/phase-2/#cierre-del-lote-del-terminal): repetir el mismo comando, que sólo consulta y nunca vuelve a cerrar |
| Necesito consultar al proveedor el resultado del pago o documento original | [Consulta explícita del efecto original](/guide/implementation/phase-2/#consulta-explícita-del-efecto-original): disponibilidad, autorización y recuperación de la misma solicitud |
| Necesito retirar una reserva de compensación que nunca se envió | [Cancelación de una reserva antes del envío](/guide/implementation/phase-2/#cancelación-de-una-reserva-antes-del-envío): decisión local con motivo; no devuelve dinero |
| El host no recibió el acuse de un resultado | [Trabajo de impresión](printing.md): recuperar evidencia sin repetir efecto |
| Un worker no arranca después de una actualización | [Un worker que no arranca](https://github.com/developer-implementos/pos-platform/blob/4d578171bbc76b4b44e06838a1170c035de740c3/tools/deploy/README.md#un-worker-que-no-arranca): el `code` de `application.start.failed` dice si la base no es la que el worker espera o si no respondió |
| Un worker dejó de correr, o no logra arrancar | [El del país](https://github.com/developer-implementos/pos-platform/blob/57812a67f181c7b74b92a3cbd1448d97d25d27ca/tools/observability/runbooks/country-worker-silent.md) o [el de una sucursal](https://github.com/developer-implementos/pos-platform/blob/57812a67f181c7b74b92a3cbd1448d97d25d27ca/tools/observability/runbooks/branch-worker-silent.md): qué deja de actualizarse, cómo distinguir por qué no corre y qué hacer |
| El país no puede programar la publicación comercial porque su Redis no acepta trabajo | [Redis de los trabajos del país](https://github.com/developer-implementos/pos-platform/blob/760b4afe1cdb00c7cbce4655a5ad51385fc2fdd2/tools/observability/runbooks/country-jobs-redis-unavailable.md): qué sigue funcionando, por qué lo rechaza y qué hacer con cada causa |
| Se perdió el servidor o se restauró una copia | [Restauración y retorno controlado](/explore/recovery/), y los [pasos para poner en servicio una sucursal restaurada](https://github.com/developer-implementos/pos-platform/blob/86b47f41165bffd348b2a1953686a324a28356fc/tools/database/README.operational.md#poner-en-servicio-una-sucursal-restaurada): qué vuelve solo, qué hay que repetir y qué hay que conciliar |

## Evidencia y límites

El [alcance F02](/guide/implementation/phase-2/) identifica la revisión y el estado de integración del historial común y los expedientes. Un expediente organiza el seguimiento; sus permisos no sustituyen los permisos del pago, documento o dispositivo ni habilitan una recuperación financiera.

La [prueba de recuperación comercial](https://github.com/developer-implementos/pos-platform/blob/98f8987bfa8764ab77f6a55a7686f2ed7884d541/apps/branch-api/test/commercial-recovery.integration.test.ts) cubre pérdida del acuse de commit, reinicio, exclusión entre venta y compensación y revisión durable. La [verificación F02-13](https://github.com/developer-implementos/pos-platform/blob/98f8987bfa8764ab77f6a55a7686f2ed7884d541/delivery/reviews/F02-13-verification.md) fija su alcance y resultados.

El recorrido de restauración de instalaciones es una propuesta operativa: exige copia independiente, exclusión del escritor anterior, retención y conciliación. No acredita RPO cero ni un ensayo de recuperación de sucursal. Restaurar una base anterior a la revocación de un equipo puede devolver esa credencial revocada ([ADR-23](/guide/architecture/device-activation/#límites)); excluirla tras un restore pertenece a F03-06. La [fase piloto](/guide/roadmap/phase-05/) conserva sus entregables y aceptación; ninguna acción documental debe marcar esos ensayos como ejecutados.

F02-04 mantiene las acciones por efecto y los runbooks que aún deben completarse y verificarse según su ficha. La revisión técnica de los incrementos y la aceptación humana conservan registros separados; disponer de historial y responsables no completa ese entregable. La bandeja de efectos sin resolver localiza los pendientes, pero no agrega esas acciones.
